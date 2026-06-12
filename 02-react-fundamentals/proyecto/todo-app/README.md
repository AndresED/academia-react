# Proyecto — Todo App

## Descripción

Aplicación de tareas que consolida JSX, props, state y composición — primer proyecto de portafolio.

## Historias de usuario

| ID | Historia | Criterio |
|----|----------|----------|
| US-1 | Crear tarea | Input + Enter añade tarea |
| US-2 | Completar tarea | Toggle marca done |
| US-3 | Filtrar | All / Active / Completed |
| US-4 | Eliminar | Botón elimina una tarea |
| US-5 | Persistir | localStorage sobrevive refresh |

## Arquitectura

```
src/
├── components/     # UI presentacional
├── features/todos/ # lógica + tipos
├── App.tsx
└── main.tsx
```

## Diagrama

```mermaid
flowchart TB
  App --> TodoProvider
  TodoProvider --> TodoInput
  TodoProvider --> TodoFilters
  TodoProvider --> TodoList
  TodoList --> TodoItem
```

## Roadmap

1. Layout + lista estática
2. State lift en App
3. Filtros + contadores
4. Persistencia localStorage
5. Refactor composición + a11y

## Graduación

- [ ] TypeScript strict
- [ ] Sin prop drilling excesivo (preparar Context fase 5)
- [ ] Keyboard accessible
- [ ] README con decisiones
