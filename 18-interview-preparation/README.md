# Fase 18 — Preparación para Entrevistas

Banco de preguntas por nivel y tema. Practica en voz alta; para mocks indica **"Mock interview Senior"**.

## Índice

- [React — Junior](#react--junior)
- [React — Mid](#react--mid)
- [React — Senior](#react--senior)
- [React — Staff](#react--staff)
- [Next.js](#nextjs)
- [Rendering](#rendering)
- [Performance](#performance)
- [Arquitectura](#arquitectura)
- [State Management](#state-management)
- [Ejercicios live coding](#ejercicios-live-coding)

---

## React — Junior

1. ¿Qué es JSX y a qué compila?
2. Diferencia entre props y state.
3. ¿Qué son las keys en listas y por qué importan?
4. ¿Componente controlado vs no controlado?
5. ¿Qué hace `useEffect`?
6. ¿Cuándo usar Fragment?
7. ¿Cómo pasar datos de hijo a padre?
8. ¿Qué es el lifting state up?
9. ¿Diferencia entre `null`, `undefined` y `false` en render condicional?
10. ¿Qué es StrictMode?

---

## React — Mid

1. Explica el ciclo de vida en componentes funcionales (hooks equivalentes).
2. ¿Stale closure en hooks? ¿Cómo lo evitas?
3. `useMemo` vs `useCallback` — cuándo usar cada uno.
4. ¿Cuándo NO memoizar?
5. Custom hooks — reglas y beneficios.
6. Error Boundaries — qué capturan y qué no.
7. ¿Cómo estructurarías una app mediana en carpetas?
8. React 18 automatic batching — qué cambió.
9. Portal — casos de uso.
10. ¿Cómo testearías un formulario con RTL?

---

## React — Senior

1. Explica reconciliación y el rol de Fiber.
2. ¿Concurrent React y `useTransition`/`useDeferredValue`?
3. Diseña state management para ecommerce multi-vendor.
4. ¿Cómo migrarías CRA a Vite sin downtime de equipo?
5. Estrategia de code splitting en portal enterprise.
6. ¿Server Components vs Client — criterios de decisión?
7. Accessibility en design system — cómo lo garantizas.
8. ¿Cómo detectar y fix memory leaks en SPA?
9. Feature flags + lazy routes — implementación.
10. Trade-offs Context vs Zustand vs RTK en org de 20 devs frontend.

---

## React — Staff

1. Define frontend platform team vs feature teams — ownership.
2. RFC: adoptar microfrontends en banco regulado — riesgos.
3. Design system governance a escala (versionado, breaking changes).
4. Observability strategy — RUM, Core Web Vitals en CI.
5. ¿Cómo alinear DTOs backend con tipos frontend en monorepo?
6. Capacity planning CDN + edge para Black Friday.
7. Mentoring: cómo elevar mid → senior en 6 meses.
8. Build vs buy para component library.
9. Incident response: deploy rollback vs feature flag.
10. Technical vision document — estructura que recomiendas.

---

## Next.js

**Junior:** ¿Diferencia pages vs app router? ¿Qué es `layout.tsx`?

**Mid:** SSR vs SSG vs ISR — cuándo cada uno. Middleware use cases.

**Senior:** Caching en App Router (fetch cache, segment config). Streaming SSR con Suspense.

**Staff:** Multi-region deployment. Auth session en edge vs server. Cost optimization Vercel/AWS.

---

## Rendering

**Junior:** ¿Qué dispara un re-render?

**Mid:** Virtual DOM — mito vs realidad. ¿Por qué keys estables?

**Senior:** Scheduler priorities. Hydration mismatch — causas y fixes.

**Staff:** Render en SSR + partial hydration roadmap. Impacto de third-party scripts en INP.

---

## Performance

**Junior:** Lazy loading básico con `React.lazy`.

**Mid:** Profiler workflow. Web Vitals LCP, INP, CLS.

**Senior:** Virtualización 100k rows. Bundle analysis y tree-shaking breaks.

**Staff:** Performance budgets en CI. RUM vs lab data. Org-wide perf champions program.

---

## Arquitectura

**Junior:** Separar componentes presentacionales y contenedores — ¿sigue vigente?

**Mid:** Feature folders vs layer folders. Public API por módulo.

**Senior:** BFF vs direct API. Modular monolith frontend boundaries.

**Staff:** Enterprise reference architecture diagram — presenta uno de ecommerce global.

---

## State Management

**Junior:** Context API limitaciones.

**Mid:** Normalized state (RTK entity adapter). Optimistic updates flow.

**Senior:** Event-driven UI con server state (Query) + client state (Zustand) — divide responsabilidades.

**Staff:** Migration Redux → TanStack Query en app legacy — plan por fases.

---

## Ejercicios live coding

| Nivel | Ejercicio | Tiempo |
|-------|-----------|--------|
| Junior | Todo item con toggle | 20 min |
| Mid | Debounced search con abort | 30 min |
| Senior | Data table sort + filter + pagination | 45 min |
| Staff | Diseña API de `<DataTable>` compound | 30 min discusión |

---

## Mock interview — guión

1. Intro 5 min
2. Deep dive proyecto portafolio 15 min
3. 3 preguntas Senior mezcladas 20 min
4. Live coding Mid 25 min
5. System design frontend 20 min
6. Preguntas del candidato 5 min

Indica **"Mock interview Senior"** cuando quieras simular este flujo.
