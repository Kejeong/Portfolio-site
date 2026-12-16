---
title: 자료구조 정리
date: 2026-12-16
order:
series:
tags: []
summary: java에서 주로 사용하는 자료구조 모음
draft: false
---
## 1. 컬렉션 프레임워크 구조

```
Iterable
 └─ Collection
     ├─ List   : ArrayList, LinkedList, Vector, Stack
     ├─ Set    : HashSet, LinkedHashSet, TreeSet
     └─ Queue  : PriorityQueue, ArrayDeque (Deque), LinkedList
Map (Collection과 별개)
     └─ HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap, Hashtable
```

## 2. 시간복잡도 요약

| 자료구조 | 조회 | 삽입 | 삭제 | 순서 | 중복 | null |
|---|---|---|---|---|---|---|
| ArrayList | O(1) | 끝 O(1)*, 중간 O(n) | O(n) | 삽입순 | O | O |
| LinkedList | O(n) | 앞/뒤 O(1) | 앞/뒤 O(1) | 삽입순 | O | O |
| HashSet | O(1) | O(1) | O(1) | 없음 | X | 1개 |
| LinkedHashSet | O(1) | O(1) | O(1) | 삽입순 | X | 1개 |
| TreeSet | O(log n) | O(log n) | O(log n) | 정렬 | X | X |
| HashMap | O(1) | O(1) | O(1) | 없음 | key X | key 1개 |
| LinkedHashMap | O(1) | O(1) | O(1) | 삽입순 | key X | key 1개 |
| TreeMap | O(log n) | O(log n) | O(log n) | key 정렬 | key X | key X |
| ArrayDeque | 양끝 O(1) | 양끝 O(1) | 양끝 O(1) | 삽입순 | O | X |
| PriorityQueue | 최소/최대 O(1) | O(log n) | O(log n) | 우선순위 | O | X |

\* 끝에 추가는 amortized O(1). 용량이 가득 차면 배열을 확장하며 복사한다.
해시 계열은 평균 O(1)이며, 해시 충돌이 심하면 최악 O(n)(Java 8+는 버킷이 길어지면 트리로 전환되어 O(log n)).

---

## 3. List

순서가 있고 중복을 허용한다. 인덱스로 접근한다.

### ArrayList
- 내부적으로 **동적 배열**. 기본 선택지.
- 인덱스 조회가 빠르다. 중간 삽입/삭제는 요소를 밀어야 해서 느리다.
- 용량이 부족하면 약 1.5배로 확장한다.

```java
List<String> list = new ArrayList<>();
list.add("a");
list.add(0, "b");        // 중간 삽입 O(n)
String s = list.get(1);  // O(1)
list.remove("a");
list.size();
list.contains("b");      // O(n)
```

### LinkedList
- **이중 연결 리스트**. `List`와 `Deque`를 모두 구현한다.
- 앞/뒤 삽입·삭제가 빠르지만 `get(i)`는 O(n).
- 실무에서는 캐시 지역성 때문에 대부분 `ArrayList`/`ArrayDeque`가 더 빠르다.

### 불변 리스트
```java
List<Integer> fixed = List.of(1, 2, 3);          // 수정 불가, null 불가
List<Integer> view  = Arrays.asList(1, 2, 3);    // 크기 고정, set은 가능
List<Integer> copy  = new ArrayList<>(fixed);    // 수정 가능한 복사본
```

> `Vector`, `Stack`은 동기화된 레거시 클래스다. 새 코드에서는 쓰지 않는다.

---

## 4. Set

중복을 허용하지 않는다.

| 구현체 | 특징 | 사용처 |
|---|---|---|
| `HashSet` | 해시 기반, 순서 보장 X | 중복 제거, 존재 여부 확인 |
| `LinkedHashSet` | 삽입 순서 유지 | 순서가 필요한 중복 제거 |
| `TreeSet` | 정렬 유지 (Red-Black Tree) | 정렬된 상태, 범위 검색 |

```java
Set<Integer> set = new HashSet<>();
set.add(1);
set.add(1);               // false, 무시됨
set.contains(1);          // O(1)

TreeSet<Integer> ts = new TreeSet<>(List.of(5, 1, 3));
ts.first();               // 1
ts.floor(4);              // 3 (4 이하 중 최대)
ts.ceiling(4);            // 5 (4 이상 중 최소)
ts.subSet(1, 5);          // [1, 5) 범위
```

**주의**: 커스텀 객체를 `HashSet`/`HashMap` key로 쓰려면 `equals()`와 `hashCode()`를 반드시 함께 재정의해야 한다. `TreeSet`은 `Comparable` 또는 `Comparator`가 필요하다.

---

## 5. Map

key-value 쌍을 저장한다. key는 중복 불가.

### HashMap
- 해시 테이블 기반. 가장 많이 쓴다.
- 해시 충돌은 버킷의 연결 리스트로 처리하고, 길이가 8 이상이면 트리로 전환한다.
- 스레드 안전하지 않다.

```java
Map<String, Integer> map = new HashMap<>();
map.put("apple", 1);
map.get("apple");                       // 1
map.getOrDefault("kiwi", 0);            // 0
map.putIfAbsent("apple", 99);           // 이미 있으면 무시
map.merge("apple", 1, Integer::sum);    // 카운팅: 기존값 + 1
map.computeIfAbsent("k", k -> 0);
map.containsKey("apple");

for (Map.Entry<String, Integer> e : map.entrySet()) {
    System.out.println(e.getKey() + "=" + e.getValue());
}
```

### 그 외 Map

| 구현체 | 특징 |
|---|---|
| `LinkedHashMap` | 삽입 순서 유지. `accessOrder=true`로 LRU 캐시 구현 가능 |
| `TreeMap` | key 정렬. `firstKey`, `floorKey`, `headMap`, `tailMap` 등 지원 |
| `ConcurrentHashMap` | 멀티스레드 환경용. 버킷 단위 락으로 높은 동시성 |
| `Hashtable` | 레거시, 전체 동기화. 사용하지 않는다 |
| `EnumMap` | enum key 전용, 배열 기반이라 매우 빠르다 |

```java
// LRU 캐시
class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LRUCache(int capacity) {
        super(16, 0.75f, true);
        this.capacity = capacity;
    }
    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}
```

---

## 6. Queue / Deque

### Queue (FIFO)
```java
Queue<Integer> q = new LinkedList<>();   // 또는 ArrayDeque
q.offer(1);      // 추가 (실패 시 false)
q.peek();        // 맨 앞 확인 (비어있으면 null)
q.poll();        // 꺼내기 (비어있으면 null)
```

`add/remove/element`는 실패 시 예외를 던지고, `offer/poll/peek`는 `false`/`null`을 반환한다.

### Deque (양방향 큐)
**스택과 큐를 모두 대체**하는 `ArrayDeque`를 권장한다.

```java
Deque<Integer> dq = new ArrayDeque<>();
dq.offerFirst(1);  dq.offerLast(2);
dq.pollFirst();    dq.pollLast();
dq.peekFirst();    dq.peekLast();
```

### Stack 대신 ArrayDeque
```java
Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);     // 앞에 추가
stack.peek();      // 맨 위 확인
stack.pop();       // 꺼내기
```

### PriorityQueue (힙)
- 우선순위가 가장 높은 요소를 먼저 꺼낸다. 기본은 **최소 힙**.
- 내부 순회 순서는 정렬되어 있지 않다. `poll()`로 꺼낼 때만 순서가 보장된다.

```java
PriorityQueue<Integer> minHeap = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());

// 커스텀 정렬
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
```

**사용처**: 다익스트라, 작업 스케줄링, Top-K 문제, 중앙값 구하기(두 개의 힙).

---

## 7. 배열 (Array)

크기가 고정된 가장 기본적인 구조. 기본형(`int[]`)을 그대로 담을 수 있어 메모리 효율이 좋다.

```java
int[] arr = new int[5];
int[][] grid = new int[3][4];
Arrays.sort(arr);
Arrays.fill(arr, -1);
Arrays.toString(arr);
Arrays.asList(1, 2, 3);
int[] copy = Arrays.copyOf(arr, arr.length);
```

---

## 8. 직접 구현하는 자료구조

JDK에 없거나 원리 이해를 위해 직접 구현하는 것들.

### 연결 리스트 노드
```java
class Node<T> {
    T val;
    Node<T> next;
    Node(T val) { this.val = val; }
}
```

### 트리
```java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
```
- **이진 탐색 트리(BST)**: 왼쪽 < 루트 < 오른쪽. 평균 O(log n), 한쪽으로 쏠리면 O(n).
- **균형 트리**: AVL, Red-Black Tree. `TreeMap`/`TreeSet`이 Red-Black Tree를 쓴다.
- **순회**: 전위(루트-좌-우), 중위(좌-루트-우), 후위(좌-우-루트), 레벨(BFS).

### 그래프
```java
// 인접 리스트 (가장 일반적)
List<List<Integer>> graph = new ArrayList<>();
for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
graph.get(a).add(b);   // a -> b
graph.get(b).add(a);   // 무방향이면 양쪽 추가
```

| 표현 | 공간 | 간선 확인 | 적합한 경우 |
|---|---|---|---|
| 인접 리스트 | O(V+E) | O(degree) | 희소 그래프 (대부분의 경우) |
| 인접 행렬 | O(V²) | O(1) | 밀집 그래프, 정점 수가 작을 때 |

**탐색**
```java
// BFS: Queue 사용, 최단 거리(가중치 없음)
Queue<Integer> q = new ArrayDeque<>();
boolean[] visited = new boolean[n];
q.offer(start);
visited[start] = true;
while (!q.isEmpty()) {
    int cur = q.poll();
    for (int next : graph.get(cur)) {
        if (!visited[next]) {
            visited[next] = true;
            q.offer(next);
        }
    }
}

// DFS: 재귀 또는 Stack 사용
void dfs(int cur) {
    visited[cur] = true;
    for (int next : graph.get(cur)) {
        if (!visited[next]) dfs(next);
    }
}
```

### Union-Find (서로소 집합)
```java
int[] parent = new int[n];
for (int i = 0; i < n; i++) parent[i] = i;

int find(int x) {
    return parent[x] == x ? x : (parent[x] = find(parent[x])); // 경로 압축
}
void union(int a, int b) {
    parent[find(a)] = find(b);
}
```

### 트라이 (Trie)
```java
class Trie {
    Trie[] children = new Trie[26];
    boolean end;
}
```
문자열 접두사 검색, 자동완성에 사용한다.

---

## 9. 정렬과 비교

```java
// Comparable: 클래스 자체의 기본 정렬 기준
class User implements Comparable<User> {
    String name; int age;
    @Override
    public int compareTo(User o) { return Integer.compare(this.age, o.age); }
}

// Comparator: 외부에서 정렬 기준 지정
list.sort(Comparator.comparing(User::getAge).thenComparing(User::getName));
list.sort(Comparator.comparing(User::getAge).reversed());
Collections.sort(list);
```

> 뺄셈(`a - b`)으로 비교하면 오버플로 위험이 있다. `Integer.compare(a, b)`를 쓴다.

---

## 10. 유틸 클래스

```java
Collections.sort(list);
Collections.reverse(list);
Collections.shuffle(list);
Collections.max(list);
Collections.unmodifiableList(list);
Collections.frequency(list, x);

// 컬렉션 변환
List<Integer> list = new ArrayList<>(set);
Set<Integer> set = new HashSet<>(list);
int[] arr = list.stream().mapToInt(Integer::intValue).toArray();
List<Integer> boxed = Arrays.stream(arr).boxed().collect(Collectors.toList());
```

---

## 11. 상황별 선택 가이드

| 상황 | 선택 |
|---|---|
| 순서 있는 데이터, 인덱스 접근 | `ArrayList` |
| 중복 제거 | `HashSet` |
| 중복 제거 + 삽입 순서 유지 | `LinkedHashSet` |
| 정렬된 상태 유지, 범위 검색 | `TreeSet` / `TreeMap` |
| key로 빠른 조회 | `HashMap` |
| 개수 세기 | `HashMap` + `merge` |
| 스택 | `ArrayDeque` |
| 큐 / 양방향 큐 | `ArrayDeque` |
| 우선순위 처리, Top-K | `PriorityQueue` |
| LRU 캐시 | `LinkedHashMap` |
| 멀티스레드 공유 Map | `ConcurrentHashMap` |
| 멀티스레드 공유 List | `CopyOnWriteArrayList` |
| enum을 key로 | `EnumMap` / `EnumSet` |

---

## 12. 자주 하는 실수

- **`ConcurrentModificationException`**: 반복문 안에서 컬렉션을 직접 수정하면 발생한다. `Iterator.remove()` 또는 `removeIf()`를 쓴다.
  ```java
  list.removeIf(x -> x % 2 == 0);
  ```
- **`equals`/`hashCode` 미구현**: 커스텀 객체를 해시 컬렉션에 넣으면 조회가 실패한다.
- **`List.remove(int)` vs `remove(Object)`**: `List<Integer>`에서 `list.remove(1)`은 인덱스 1을 삭제한다. 값을 지우려면 `list.remove(Integer.valueOf(1))`.
- **`Arrays.asList`의 크기 고정**: `add`/`remove` 시 `UnsupportedOperationException`.
- **`Integer` 비교**: `==`는 -128~127 범위 밖에서 참조 비교가 되므로 `equals()`를 쓴다.
- **`PriorityQueue` 순회**: `for-each`나 `toString()` 결과는 정렬 순서가 아니다.
- **`Stack` 클래스 사용**: 레거시이므로 `ArrayDeque`로 대체한다.
- **용량 지정**: 크기를 알면 `new ArrayList<>(n)`, `new HashMap<>(n)`으로 재할당 비용을 줄인다.
