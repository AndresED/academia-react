# Fase 5 — State Management

## Lecciones

| Día | Tema |
|-----|------|
| 1 | Estado local vs global — cuándo escalar |
| 2 | Context API |
| 3 | Zustand |
| 4 | Redux Toolkit |
| 5 | Jotai |
| 6 | Comparativa y decisión arquitectónica |

## Comparativa rápida

| Solución | Mejor para | Evitar cuando |
|----------|------------|---------------|
| Context | Theme, auth, i18n | Alto churn de updates |
| Zustand | Apps medianas, DX | Requisitos time-travel estrictos |
| RTK | Enterprise, devtools, middleware | Prototipos pequeños |
| Jotai | Estado atómico granular | Equipo sin experiencia atoms |

## Proyecto

**Ecommerce** — carrito, catálogo, checkout UI con solución elegida + doc ADR.

→ [06 React Router](../06-react-router/README.md)
