---
title: "Spring AI 학습 노트 (팔레트)"
date: 2026-11-15
order: 5
tags: [Spring AI, 팔레트]
summary: "팔레트에 Spring AI 임베딩을 붙이며 정리한 흐름과 pgvector 저장 방식"
source: notion
---

#### 1. 임베딩이란?

**글을 숫자 배열(벡터)로 바꾼 것**이에요. 의미가 비슷한 글은 비슷한 숫자 배열이 돼요.

```
"트러블 피부 진정 크림"      → [0.12, -0.03, 0.88, ..., 0.05]   (숫자 1536개)
"여드름 피부용 시카 크림"    → [0.10, -0.01, 0.85, ..., 0.07]   ← 위와 거의 비슷
"면 100% 오버핏 티셔츠"      → [-0.40, 0.66, 0.02, ..., -0.21]  ← 많이 다름
```

- **숫자 1536개**: `text-embedding-3-small` 모델이 글 하나를 숫자 1536개로 바꿔요. 각 숫자가 무슨 뜻인지는 사람이 알 수 없어요. 모델이 학습하면서 정한 "의미 좌표"예요.
- **의미 비교**: 두 벡터의 **방향이 얼마나 같은지**(코사인 유사도)로 의미가 가까운지 알 수 있어요. "트러블"과 "여드름"은 글자는 다르지만 의미가 가까워서 벡터도 가까워요. **키워드 검색과 가장 다른 점**이 이거예요.
- **누가 만드나**: OpenAI 서버가 만들어요. 우리는 글을 보내고 숫자 배열을 받기만 해요. 이게 OpenAI API 호출이에요.

#### 2. Spring AI가 해 주는 일

Spring AI는 **OpenAI API를 직접 HTTP로 부르지 않게 해 주는 라이브러리**예요.

**설정** (ai-service/src/main/resources/application.yaml)

```yaml
spring:
  ai:
    openai:
      api-key: ${OPENAI_API_KEY}          # OpenAI 인증 키
      embedding:
        options:
          model: text-embedding-3-small   # 어떤 임베딩 모델을 쓸지
          dimensions: 1536                # 숫자 몇 개로 바꿀지
```

이렇게만 적으면 Spring AI가 `EmbeddingModel` **빈을 자동으로 만들어 줘요.** 우리는 주입받아서 쓰기만 하면 돼요.

```java
// RecommendEmbedUseCase.java
private final EmbeddingModel embeddingModel;   // Spring AI가 만들어 준 빈 (OpenAI 연결)

List<float[]> vectors = embeddingModel.embed(List.of(
        "카테고리: 스킨케어\n상품명: 수분 크림\n설명: 촉촉한 크림",
        "카테고리: 선케어\n상품명: 선크림\n설명: 끈적임 없는 선크림"
));
// vectors.get(0) → float[1536], vectors.get(1) → float[1536]
```

`embed(List<String>)` 한 번에 **글 여러 개를 HTTP 요청 한 번으로** 보내요. 그래서 20개를 묶어서 보내고 있어요.

**우리가 쓰는 건 이 메서드 하나뿐이에요.** Spring AI에는 채팅(ChatGPT), 이미지 등도 있지만 다 꺼 뒀어요(`chat: none` 등).

#### 3. 무엇을 임베딩하나 (글 만들기)

임베딩할 **글을 우리가 직접 만들어서** 보내요. 상품과 설문 두 종류예요.

**상품** (`RecommendProduct.java`)

```java
public String embeddingSource() {
    return "카테고리: " + categoryName + "\n상품명: " + name + "\n설명: " + description;
}
// → "카테고리: 스킨케어\n상품명: 시카 진정 크림\n설명: 트러블 피부를 위한 진정 크림"
```

**설문** (`BeautyProfile.java`)

```java
public String embeddingSource() {
    return "피부 타입: " + skinType.getLabel()
            + "\n피부 고민: " + ...       // 트러블, 모공
            + "\n선호 성분: " + ...       // 시카(병풀), 나이아신아마이드
            + "\n관심 카테고리: " + ...;  // 스킨케어
}
// → "피부 타입: 지성\n피부 고민: 트러블, 모공\n선호 성분: 시카(병풀)\n관심 카테고리: 스킨케어"
```

**넣지 않는 것**

- 상품의 **전성분**: 성분은 사전으로 정확하게 처리해요. 임베딩에 넣으면 사전이 바뀔 때마다 다시 임베딩해야 해요.
- 설문의 **피하는 성분**: 이건 순서를 정하는 데 쓰지 않고, SQL로 **확실하게 빼는 데만** 써요.

**두 글을 비교하는 이유**: 설문 글 "트러블, 모공, 시카"와 상품 글 "트러블 피부를 위한 진정 크림"이 의미상 가까우니까, 벡터도 가깝게 나와요. **이게 "내 피부에 맞는 순서"의 원리예요.**

#### 4. 언제 만드나 (전체 흐름)

**OpenAI는 느리고 실패할 수도 있는 외부 서버**라서, 이벤트를 받을 때 바로 부르지 않고 **두 단계로 나눴어요.**

```
① 이벤트 받기 (빠름, DB만)                  ② 임베딩 채우기 (느림, OpenAI)
───────────────────────────────            ─────────────────────────────────
market 상품 변경                            RecommendScheduler (5초마다)
  ↓ Kafka product.events                       ↓
RecommendProductEventListener                 "embedding이 null인 상품 20개 줘"
  ↓                                            ↓
recommend_product에 저장                      embeddingModel.embed(글 20개)  ← OpenAI 호출
  embedding = null  ← "아직 안 만듦" 표시         ↓
                                              recommend_product.embedding에 저장
```

**① 이벤트 받기** (`RecommendApplyProductChangeUseCase.java`)

```java
public void apply(ProductChangedEvent event, LocalDateTime eventAt) {
    IngredientMatch match = IngredientDictionary.match(event.ingredientsText());  // 성분 태그 (사전)
    RecommendProduct product = recommendProductRepository.findById(event.productId()).orElse(null);

    if (product == null) {
        recommendProductRepository.save(RecommendProduct.create(event, eventAt, match));  // 새 상품: embedding은 null로 시작
    } else {
        String beforeHash = product.getEmbeddingSourceHash();
        product.apply(event, eventAt, match);
        if (!beforeHash.equals(product.getEmbeddingSourceHash())) {   // 글이 바뀌었으면
            recommendVectorRepository.clearProductEmbedding(event.productId());  // 임베딩을 지움 → ②가 다시 만듦
        }
    }
}
```

**해시를 쓰는 이유**: 글(카테고리·이름·설명)의 SHA-256 값을 저장해 둬요. 가격이나 판매 여부만 바뀌면 글이 같아서 해시도 같아요. 그래서 **OpenAI를 다시 부르지 않아요.** 비용과 시간이 절약돼요.

**② 임베딩 채우기** (`RecommendEmbedUseCase.java`)

```java
private void embedProducts() {
    List<Long> ids = recommendVectorRepository.findProductIdsToEmbed(20);   // embedding이 null인 판매 중 뷰티 상품
    List<RecommendProduct> products = recommendProductRepository.findAllById(ids);

    List<float[]> embeddings = embed("PRODUCT",
            products.stream().map(RecommendProduct::embeddingSource).toList());  // OpenAI 한 번 호출
    if (embeddings == null) return;   // 실패 → 그대로 두고 5초 뒤 다시

    for (int i = 0; i < products.size(); i++) {
        recommendVectorRepository.saveProductEmbedding(
                products.get(i).getId(), products.get(i).getEmbeddingSourceHash(), embeddings.get(i));
    }
}
```

**두 단계로 나눈 이유**

- **OpenAI가 죽어도 상품 반영은 돼요.** 예를 들어 판매 중지 이벤트는 바로 반영돼서 추천에서 빠져요. 임베딩만 나중에 채워져요.
- **DB 트랜잭션을 오래 잡지 않아요.** OpenAI 응답을 기다리는 동안 DB 연결을 붙잡고 있지 않아요.
- **실패해도 자동으로 다시 시도돼요.** `null`인 행이 남아 있으면 다음 5초에 또 집어 가요.

설문도 같아요. 저장할 때 `embedding = null`로 지우고, 스케줄러가 채워요.

---

#### 5. 어디에 저장하나 (pgvector)

PostgreSQL은 원래 숫자 1536개짜리 배열을 "벡터"로 다루지 못해요. **pgvector 확장**이 `vector` 타입과 거리 계산 연산자를 추가해 줘요. 1단계에서 이미지를 바꾸고 확장을 만든 게 이걸 위해서예요.

**테이블** (`V3__create_recommend_product.sql`)

```sql
create table recommend_product (
    ...
    ingredient_tags text[] not null,     -- 성분 태그 (사전 결과)
    embedding vector(1536),              -- 임베딩 (OpenAI 결과). null이면 아직 안 만듦
    ...
);
```

**저장** (`RecommendVectorRepository.java`)

```java
public boolean saveProductEmbedding(Long productId, String sourceHash, float[] embedding) {
    return jdbcTemplate.update(
            "update recommend_product set embedding = cast(? as vector) where id = ? and embedding_source_hash = ?",
            toVector(embedding), productId, sourceHash) == 1;
}
// toVector: float[] → "[0.12,-0.03,0.88,...]" 문자열 → SQL에서 vector 타입으로 변환
```

`and embedding_source_hash = ?` 조건이 있어서, OpenAI를 기다리는 동안 상품 글이 바뀌었으면 저장하지 않아요. 옛날 글로 만든 임베딩이 덮어쓰는 걸 막아요.

**JPA 대신 JdbcTemplate을 쓰는 이유**: JPA는 `vector` 타입을 모르기 때문에, 엔티티에서는 이 컬럼을 빼고 SQL로 직접 다뤄요.

---

#### 6. 어떻게 쓰나 (6단계 미리보기)

추천은 **SQL 한 번**으로 해요. pgvector의 `<=>` 연산자가 두 벡터의 거리(코사인 거리, 0에 가까울수록 비슷함)를 계산해요.

```sql
select p.id, p.name
from recommend_product p
where p.on_sale and p.beauty
  and p.embedding is not null
  and not (p.ingredient_tags && '{ALCOHOL,FRAGRANCE}')   -- ① 피하는 성분이 하나라도 겹치면 제외 (확실하게)
order by p.embedding <=> (select embedding from beauty_profile where member_id = 7)   -- ② 내 설문과 가까운 순
limit 10;
```

- **① 빼는 건** 성분 태그와 배열 연산(`&&` = 겹치는 게 있나)으로 해요. 임베딩과 상관없이 정확해요.
- **② 순서는** 임베딩 거리로 정해요. 의미가 비슷한 상품이 위로 와요.
- **추천을 조회할 때는 OpenAI를 부르지 않아요.** 이미 저장된 숫자끼리 DB가 계산만 해요. 그래서 빠르고 비용이 들지 않아요.
