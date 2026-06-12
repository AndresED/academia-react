# Proyecto 2 — Dashboard

## Descripción

Dashboard de métricas con charts, filtros de fecha y KPIs — evolución del dashboard vanilla (módulo 01).

## Arquitectura

Feature-based: `features/metrics`, `features/alerts`, `shared/charts`

## Historias de usuario

- US-1: Ver KPIs del periodo seleccionado
- US-2: Recibir alertas de umbrales
- US-3: Exportar vista (CSV mock)

## Diagrama

```mermaid
flowchart LR
  DashboardPage --> useMetricsQuery
  DashboardPage --> DateRangeFilter
  useMetricsQuery --> TanStackQuery
  TanStackQuery --> API
```

## Roadmap

1. Layout + KPI cards
2. Chart integración
3. TanStack Query + loading states
4. Tests + Storybook widgets
