# Rúbrica de Feedback Técnico

Referencia para evaluaciones en Modo Mentor y autoevaluación.

## Arquitectura

| Nivel | Descripción |
|-------|-------------|
| Excelente | Feature-based o hexagonal frontend claro; ports/adapters para API; sin lógica de negocio en UI |
| Bueno | Separación container/presentational; servicios para datos |
| Aceptable | Estructura plana pero organizada |
| Insuficiente | Todo en App.tsx; lógica mezclada con JSX |

## Componentes

| Nivel | Descripción |
|-------|-------------|
| Excelente | Composición, compound components donde aplique; props discriminated unions |
| Bueno | Componentes pequeños, reutilizables, tipados |
| Aceptable | Funciona pero componentes grandes |
| Insuficiente | Copy-paste, props any, sin composición |

## Performance

| Nivel | Descripción |
|-------|-------------|
| Excelente | Profiler usado; memoización medida; virtualización en listas largas |
| Bueno | React.memo/useMemo donde hay evidencia de coste |
| Aceptable | Sin optimización prematura innecesaria |
| Insuficiente | Re-renders masivos; fetch en cada render |

## Testing

| Nivel | Descripción |
|-------|-------------|
| Excelente | RTL + integración; mocks en boundaries; casos edge |
| Bueno | Tests de componentes críticos y hooks |
| Aceptable | Smoke tests básicos |
| Insuficiente | Sin tests o tests frágiles (implementation details) |

## Accesibilidad

| Nivel | Descripción |
|-------|-------------|
| Excelente | axe/lighthouse sin issues críticos; keyboard complete |
| Bueno | Labels, roles, focus visible |
| Aceptable | HTML semántico básico |
| Insuficiente | div soup; sin alt/labels |

## Escalabilidad

| Nivel | Descripción |
|-------|-------------|
| Excelente | Monorepo-ready; feature flags; lazy routes |
| Bueno | Módulos por dominio; convenciones documentadas |
| Aceptable | Escalable con refactor planificado |
| Insuficiente | Imposible añadir feature sin tocar 10 archivos |
