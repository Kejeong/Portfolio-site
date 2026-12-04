---
title: "Claude Skills 정리"
date: 2026-06-08
order: 3
tags: [AI, Claude]
summary: "개발하면서 나오는 산출물들은 옵시디언 mcp로 연결하여 깃 docs로 푸시(형상관리)"
source: notion
draft: true
---

클로드 스킬

문서작성
디자인
mcp 구축
Git 커밋
테스트 실행
리팩토링

개발하면서 나오는 산출물들은 옵시디언 mcp로 연결하여 깃 docs로 푸시(형상관리)

#### skill-creator 

-> 자주하는 작업 패턴, 산출물을 md파일로 정리해서 옵시디언에 작성
andrej-karpathy-skills ->한줄만 고쳐도 되는 코드를 여러줄로 생성,  / 유저스코프로 설정 -> 클로드를 열때마다 이 규칙이 자동으로 로드

#### superpowers 

-> 공식마켓, 클로드한테 시니어 개발자의 프로세스를 강제하는 겻 이거 만들어줘-> 보통 코드부터 작성
뭔 만들려는지, 코드전에 스펙과 계획부터, 스펙정리 > 확인 받기 > 구현 계획
태스크마다 새 에이전트, 깨끗한 컨텍스트-> 토큰도 아껴주고

#### Understand-Anything

-> 20만줄 코드베이스 -> 어디서부터 봐야할지 모를때
/understand를 했을 때 프로젝트를 전체 스캔
모든파일, 함수, 지식 그래프로 만들어줌
understnad-dashboard 그 코드가 뭐하는건지 연결이 됨

처음보는 코드베이스를 어떤 베이스로 읽어주는지 알려줌
지식베이스를 정리할 수 있는게 유용함

#### agentmemory 

마크다운에 적어놓고, 매번 기록할 수 없음.
터미널에 넣어주고 agentmemory 를 연결해주면
세션에서 일어난는 모든 것들을 기록함
로컬 DB에 저장
필요한 컨텍스트만 저장
파일 전체를 통째로 넣는데 ,이제는 필요한 것만 골라온다

claude-code-best-practice -> 남들이 만들어놓은 자료가 있음
해당 폴더를 열어서
[claude.md](http://claude.md/) -> 글로벌 파일, 규칙만 딱 간결하게 100줄 정도만 핵심 입력

프로젝트 개발  , 기획 -> 플랜모드
accept edits on -> shift버튼으로 변경 가능

#### <Hooks>
PreToolUse
PostToUse
Notifiaction

Headroom은 AI 에이전트가 읽는 모든 것을 LLM에 도달하기 전에 압축한다. 토큰 절감의 효과 -> 비용을 아낌

[claude.md](http://claude.md/) 모든 프로젝트를 다 담고 있음
모든 파일을 읽어 올 수 있고 그 파일을 바탕으로 수행 -> 프로젝트의 구조를 정리

PlanMode
계획만 세우고 실행은 안함

Accept Mode
계획+실행까지 함
