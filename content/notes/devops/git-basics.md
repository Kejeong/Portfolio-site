---
title: "Git 정리"
date: 2026-06-18
order: 1
tags: [Git]
summary: "Git 기본 개념과 Sourcetree, WinMerge로 코드를 비교하고 충돌을 해결하는 방법"
source: notion
---

1. merge

충돌해결 스크린샷

dev ←feature merge

```javascript
A --- B --- C ------- M
              \     /
               D -- E
```

협업에서 가장많이 사용

충돌발생

⇒ 두 브랜치에서 같은 파일을 수정했을 때 발생

```javascript
<<<<<<< HEAD
현재 브랜치 내용
=======
병합하려는 브랜치 내용
>>>>>>> feature/login
```

```javascript
<<<<<<< HEAD 는 현재 내가 있는 브랜치의 내용
========은 두 변경사항을 나누는 구분선을 의미
>>>>>>> feature/login merge로 가져오려는 브랜치의 내용
```

충돌 해결

IDE에서 직접 충돌나는 파일 수정후 add후 커밋해야 완전 충돌이 해결이 되는 것

1. revert (되돌리기)

```javascript
A --- B --- C --- D
```

해당상황에서 D의 커밋을 잘못 올렸을 경우, 

커밋 히스토리에서는 삭제되지 않고 E라는 새로운 커밋내용(방금전 커밋삭제)이 생성

```javascript
A --- B --- C --- D --- E
```

1. rebase (이력정리)

```javascript
main
A --- B --- C

feature
A --- B --- C --- D --- E
```

이런상황에서 main이 변경됨

```javascript
main
A --- B --- C --- F --- G

feature
A --- B --- C --- D --- E
```

1. Git bash (터미널로 작업시)

```javascript
git checkout feature
git rebase main

실무에서는 보통
git pull --rebase
```

1. source tree로 작업시

pull받을때 rebase 체크

⇒ 최종결과

```javascript
A --- B --- C --- F --- G --- D' --- E'
```

쉽게설명하면, base commit을 main 기준으로 잡고 브랜치에서 D와 E를 떼오는 방식

그래서 이력이 일직선이 됨.

**특징**

- 커밋 이력이 깔끔함
- Merge Commit 없음
- 이미 공유한 브랜치에서는 조심
- 잘못하면 꼬일수 있어서 공유브랜치에서는 조심

**비유**

원본 문서 최신본을 받아서

“내 작업만 다시 덮어쓰기”

1. reset (커밋삭제)

```javascript
A → B → C → D
```

라고 가정할때, D의 커밋내역을 없애고 싶음

```javascript
git reset --hard HEAD~1
```

 1) soft

```javascript
git reset --soft HEAD~1
```

커밋만 취소
수정내용 유지
스테이징 유지

⇒ 즉, D파일은 아직 존재 커밋내역만 없을뿐

보통 실무에서는 , 커밋 메시지를 잘못 작성했을때

```javascript
git reset --soft HEAD~1
git commit -m "회원가입 버그 수정"
```

2)mixed -기본값

```javascript
git reset --mixed HEAD~1
```

수정내용 O
add 상태 X → unstaged된 상태
커밋 X

 3) hard

```javascript
git reset --hard HEAD~1
```

가장 위험함

수정내용 삭제
커밋 삭제
스테이징 삭제

- git reset → add 취소
- git reset --soft HEAD~1 → 커밋만 취소
- git reset --hard HEAD~1 → 진짜 삭제
- 이미 push한 커밋 취소 → **reset 말고 revert 사용**

1. git 스냅샷

일반적인 버전관리는 달라진 변경사항만 저장

git 의 경우 커밋할때마다 프로젝트의 상태전체를 찍어둔다고 생각

1. Head

현재 작업중인 브랜치

1. 브랜치 병합
1. merge전에 dev를 pull받는 이유?

⇒ 내 로컬로 받은 dev가 최신상태가 아닐수 있기 때문에 최신상태의 원격 dev를 다 풀을 받아야지만 merge를 진행할 수 있음

1. merge는 어느 브랜치에서 해야하나?

⇒ dev를 기준으로 feature/login을 합치고 싶을때

dev를 pull을 먼저 다 받고 feature/login을 merge

git checkout dev
git pull origin dev
git merge feature/login

1. merge커밋이 생성이 되는이유?

⇒ 두 브랜치가 서로 다른 커밋을 가지고 있을 때, Git이 두 작업 흐름을 하나로 합쳤다는 기록을 남기기 위해서

git client로 sourcetree사용

repository에서 터미널로 연결해서 소스트리에서 사용하기 어려운 것들은 터미널에서 처리

체리픽 같은 경우

터미널로 작업해야함

충돌이 일어났을 때 

### 5. WinMerge로 코드 비교하는 방법

WinMerge 는

파일 차이를 비교하는 도구입니다.

---

#### 📌 왜 WinMerge를 쓰는가?

- 변경된 부분을 색상으로 표시
- 충돌 해결 시 매우 유용

---

#### 🛠️ 설정 방법 (소스트리 연동)

1. 소스트리 → 설정 → Diff 탭
1. 외부 도구로 WinMerge 지정

git sourcetree

#### Sourcetree에서 가능한 것

```
✔ Commit
✔ Push
✔ Pull
✔ Merge
✔ Rebase
✔ Stash
✔ Diff 보기
```

---

#### 터미널에서 더 편한 것

```
git reflog
git cherry-pick
git bisect
git blame
git log--graph
git reset
```

같은 고급 기능.
