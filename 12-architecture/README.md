# Fase 12 — Frontend Architecture

## Lecciones

| Día | Tema |
|-----|------|
| 1 | Feature-based architecture |
| 2 | Domain Driven Frontend |
| 3 | Modular monolith frontend |
| 4 | Public API por feature |
| 5 | ADRs y governance |

## Proyecto

**Sistema empresarial** — monolito modular con boundaries como Nest modules.

## Estructura objetivo

```
src/
├── app/           # routing shell
├── features/      # bounded contexts
├── shared/        # kernel UI + utils
└── entities/      # tipos de dominio compartidos
```

→ [13 Design Patterns](../13-design-patterns/README.md)
