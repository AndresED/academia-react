# Proyecto 1 — Todo App

## Stack

React 19, TypeScript, Vite, CSS Modules

## Arquitectura

```mermaid
graph TB
  subgraph UI
    App --> TodoInput
    App --> TodoList
    App --> TodoFilters
  end
  subgraph State
    App --> useTodos
  end
  useTodos --> localStorage
```

## Historias de usuario

- US-1: Como usuario quiero añadir tareas para recordar pendientes
- US-2: Como usuario quiero marcar completadas para ver progreso
- US-3: Como usuario quiero filtrar para enfocarme

## Casos de uso

1. Añadir tarea con validación no vacía
2. Toggle completada actualiza contador
3. Filtro active no muestra completadas

## Roadmap

| Semana | Entregable |
|--------|------------|
| 1 | MVP funcional |
| 2 | a11y + tests RTL |
| 3 | Polish UI + deploy |

## Métricas de éxito

- 0 errores axe críticos
- 5+ tests de comportamiento
