# Proyecto 3 — CRM

## Descripción

CRM B2B: contactos, deals pipeline, actividad — consolida routing, forms, data fetching.

## Casos de uso

1. CRUD contactos con búsqueda
2. Pipeline kanban deals (drag opcional)
3. Timeline actividad por contacto
4. Roles: sales vs manager (vista filtrada)

## Arquitectura

```
features/
  contacts/
  deals/
  activity/
shared/
  api/
  ui/
```

## Historias de usuario

| ID | Historia |
|----|----------|
| US-1 | Crear contacto con validación email/tel |
| US-2 | Mover deal entre stages |
| US-3 | Ver historial de interacciones |

## Roadmap

4 sprints × 1 semana — ver módulos 05-08 para detalle técnico.
