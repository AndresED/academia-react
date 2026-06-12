# Proyecto — Dashboard Básico (Vanilla TypeScript)

## Descripción

Panel de métricas empresariales sin React: consolida ES6+, modules, async y DOM. Puente mental entre backend services y componentes React.

## Historias de usuario

| ID | Como | Quiero | Para |
|----|------|--------|------|
| US-1 | Gerente | Ver KPIs del mes | Decidir rápido |
| US-2 | Analista | Filtrar por región | Comparar mercados |
| US-3 | Admin | Refrescar datos | Ver información actual |
| US-4 | Usuario | Ver errores claros | Saber si falló el sistema |

## Arquitectura

```mermaid
graph LR
  UI[Dashboard UI] --> App[App Controller]
  App --> Metrics[Metrics Service]
  App --> Filters[Filter State]
  Metrics --> Api[Api Client]
  Api --> REST[REST API / Mock]
```

## Casos de uso

1. **Cargar dashboard**: sistema obtiene KPIs, gráfico ventas, alertas en paralelo.
2. **Aplicar filtro región**: recalcula KPIs sin recargar página completa.
3. **Auto-refresh**: polling cada 60s con indicador "última actualización".

## Roadmap de implementación

| Sprint | Entregable |
|--------|------------|
| 1 | Vite + TS + ApiClient + mock data |
| 2 | KPI cards + layout CSS grid |
| 3 | Filtros + estado inmutable |
| 4 | Chart simple (canvas o librería ligera) |
| 5 | Polling + error/loading states |
| 6 | Refactor modules + README arquitectura |

## Stack

- Vite + TypeScript strict
- Sin React (requisito del módulo)
- CSS modules o vanilla CSS
- Opcional: Chart.js

## Bootstrap

```bash
npm create vite@latest dashboard-basico -- --template vanilla-ts
cd dashboard-basico
npm install
npm run dev
```

## Criterios de graduación del proyecto

- [ ] Arquitectura feature/shared documentada
- [ ] Parallel fetch con manejo partial failure
- [ ] No blocking render >100ms
- [ ] README con diagrama y decisiones
- [ ] Lighthouse Accessibility >85

## Conexión con React (Fase 3)

Este dashboard se reimplementará con hooks como **Dashboard dinámico** — conserva la misma arquitectura de datos.
