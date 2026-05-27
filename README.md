# 🚢 Ship Build Progress Dashboard

HD한국조선해양 · Vue.js 실무 교육 실습 프로젝트

## 기술 스택

- Vue 3.5 + `<script setup>` + TypeScript
- Vite 8 (Rolldown)
- Tailwind CSS v4 (Vite 플러그인)
- Pinia 3 (setup 스토어)
- Vue Router 5
- TanStack Query (`@tanstack/vue-query`)
- VueUse (`@vueuse/core`)

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview  # http://localhost:4173
```

## 디렉터리 구조

```
src/
├─ components/      # ShipCard, ProgressBar, SearchBox, FilterBar
├─ composables/     # useShips (TanStack Query)
├─ stores/          # filter (Pinia)
├─ views/           # DashboardView, ShipDetailView
├─ types/           # 도메인 타입 (Ship, Block 등)
├─ router/          # Vue Router 설정
└─ assets/          # Tailwind 진입 CSS
```

## Git 단계별 빌드업

`step/00-scaffold` ~ `step/final` 브랜치로 모듈별 진척을 체크아웃 가능.

| 단계 | 브랜치 | 연결 모듈 |
|------|--------|-----------|
| 00 | `step/00-scaffold` | Module 0 — 스캐폴딩 + Tailwind v4 |
| 01 | `step/01-render` | Module 1 — 선언적 렌더링 |
| 02 | `step/02-reactivity` | Module 1 — ref 반응성 |
| 03 | `step/03-composition` | Module 2 — Composition API |
| 04 | `step/04-components` | Module 3 — props |
| 05 | `step/05-events` | Module 3 — emits + defineModel |
| 06 | `step/06-computed-watch` | Module 4 — computed + watch |
| 07 | `step/07-router` | Module 5 — Vue Router |
| 08 | `step/08-pinia` | Module 6 — Pinia |
| 09 | `step/09-composables` | Module 7 — TanStack Query + VueUse |
| 10 | `step/10-typescript` | Module 8 — 도메인 타입 강화 |
| 11 | `step/11-build-deploy` | Module 9 — 빌드/배포 |
| F | `step/final` | Module 10 — 통합 완성 |

