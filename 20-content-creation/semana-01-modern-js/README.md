# Semana 1 — Modern JavaScript

Contenido derivado del módulo `01-modern-javascript`.

---

## medium.md

**Título sugerido:** *De NestJS a React: 5 conceptos de JavaScript moderno que ya usas sin saberlo*

**Outline:**

1. Intro: el backend dev no empieza de cero
2. Destructuring = destructuring de DTOs en controllers
3. Spread immutability = nuevo state sin mutar (preview React)
4. Optional chaining en APIs anidadas de ERP
5. Event loop: por qué tu UI se congela (y en Node pasa lo mismo)
6. async/await + AbortController = cancelación que Nest no te enseña en el browser
7. Cierre: siguiente paso JSX

**Hook:** "Si escribes services en Nest, ya piensas en boundaries — ES modules es lo mismo en el frontend."

---

## linkedin.md

Esta semana cerré la Fase 1 de mi React Engineering Academy.

Lo que más me sorprendió viniendo de NestJS:

→ El event loop explica bugs que en backend rara vez ves en producción  
→ ES modules son el equivalente a `@Module` exports, pero tú defines las reglas  
→ AbortController debería ser obligatorio en cualquier búsqueda con autocomplete  

Dashboard vanilla en TypeScript antes de tocar React — recomendado si vienes de backend.

¿Alguien más aprendió React después de años en API? ¿Qué concepto os costó más?

#React #TypeScript #Frontend #BackendDeveloper

---

## hilo-x.md

**Tweet 1:** Vienes de NestJS y quieres dominar React? No empieces por JSX. Empieza por JavaScript moderno. Hilo 🧵

**Tweet 2:** Destructuring no es azúcar sintáctico — es cómo recibirás props en cada componente.

**Tweet 3:** Spread `{ ...state, x }` = inmutabilidad. Si mutas arrays en React, los bugs te persiguen.

**Tweet 4:** `?.` y `??` — en APIs enterprise anidadas ahorran try/catch hell.

**Tweet 5:** Event loop: microtasks antes de macrotasks. Por eso Promise.then corre antes que setTimeout(0).

**Tweet 6:** React 18 batching tiene sentido cuando entiendes la cola de tasks.

**Tweet 7:** AbortController en fetch = cancelar búsqueda obsoleta. Critical en CRMs.

**Tweet 8:** Proyecto semana 1: dashboard vanilla TS. Sin React. Arquitectura feature-based igual que modules Nest.

**Tweet 9:** Analogía: ApiClient frontend ≈ HttpService + interceptors.

**Tweet 10:** Siguiente semana: JSX. Si dominas esto, hooks serán lógicos no mágicos.

**Tweet 11:** Academia completa en construcción — backend senior → frontend senior.

**Tweet 12:** ¿Qué concepto JS os costó más al pasar a React? RT pls.

---

## youtube.md

**Título:** JavaScript moderno para backend developers | Semana 1 React Academy

**Duración:** ~10 min

| Min | Sección | Contenido |
|-----|---------|-----------|
| 0:00 | Hook | "Lleváis 5 años en NestJS..." |
| 0:45 | Mapa semana | 5 temas + proyecto dashboard |
| 1:30 | Destructuring + spread | Live coding KPI merge |
| 3:00 | Modules | Feature folder vs Nest module |
| 4:15 | Closures | Factory createFetcher |
| 5:30 | Event loop | Demo orden 1,4,3,2 |
| 7:00 | Async | AbortController búsqueda |
| 8:30 | Proyecto | Walkthrough estructura dashboard |
| 9:30 | CTA | Completar lab + Modo Mentor |

**B-roll:** VS Code, diagrama event loop, Chrome DevTools Performance.

---

## carrusel.md

**Slide 1:** Semana 1 — Modern JS para backend devs  
**Slide 2:** Destructuring = props en React  
**Slide 3:** Spread = state inmutable  
**Slide 4:** Closures = custom hooks preview  
**Slide 5:** Event loop = UI que no congela  
**Slide 6:** async/await + cancelación  
**Slide 7:** Proyecto: Dashboard vanilla TS  
**Slide 8:** Próximo: JSX — Sígueme para semana 2  

**Diseño:** Fondo oscuro, acentos verde/cyan, tipografía mono para código.
