# Día 2 — ES Modules

## Objetivo

Organizar código con ES Modules (`import`/`export`), entender tree-shaking, barrel files y boundaries de módulos — base directa de la arquitectura feature-based en React.

---

## Teoría detallada

### Export nombrado vs default

```typescript
// named
export function formatCurrency(n: number) { /* ... */ }
export type Money = { amount: number; currency: string };

// default (uno por archivo, preferir named en codebases grandes)
export default class InvoiceService { /* ... */ }
```

### Import

```typescript
import { formatCurrency, type Money } from './money';
import InvoiceService from './invoice-service';
import * as billing from './billing'; // namespace — evitar en app code
```

### Re-export (barrel)

```typescript
// features/billing/index.ts
export { InvoiceList } from './components/InvoiceList';
export { useInvoices } from './hooks/useInvoices';
```

### Dynamic import

```typescript
const module = await import('./heavy-chart');
// Code splitting — base de React.lazy()
```

### Tree-shaking

Bundlers (Vite, webpack) eliminan exports no usados si el código es side-effect free (`"sideEffects": false` en package.json).

### Boundaries

Un módulo debe exponer API pública mínima. Internals en subcarpetas `_internal` o no exportados.

---

## Comparación con Angular

| Angular | ES Modules React |
|---------|------------------|
| NgModule declara imports/exports | Cada archivo exporta lo suyo |
| `providedIn: 'root'` para singletons | Context o módulo singleton manual |
| Lazy loaded modules con routing | `React.lazy` + dynamic import |
| Path aliases en tsconfig | Igual: `@/features/billing` |

Angular centraliza en módulos; React distribuye en archivos — **tú** defines la frontera del feature.

---

## Comparación con NestJS

NestJS `@Module({ imports, providers, exports })` es el análogo explícito de boundaries. En React:

- **Nest Module** ≈ **feature folder** con `index.ts` barrel
- **Provider** ≈ **Context Provider** o custom hook + service module
- **Controller** ≈ **page component** + route

```typescript
// Nest: billing.module.ts exporta BillingService
// React: features/billing/index.ts exporta useBilling, BillingPage
```

---

## Casos empresariales

1. **Feature billing**: solo exportar hooks y pages; utils internos ocultos.
2. **Design system**: barrel `@acme/ui` con componentes públicos.
3. **Lazy load** módulo de reportes pesados solo cuando el rol lo permite.

---

## Ejemplos básicos

```typescript
// src/utils/format.ts
export const formatDate = (d: Date) => d.toISOString().slice(0, 10);

// src/components/KpiCard.ts
import { formatDate } from '../utils/format';
```

---

## Ejemplos intermedios

```typescript
// src/features/metrics/public-api.ts — patrón explícito (recomendado en enterprise)
export { MetricsDashboard } from './pages/MetricsDashboard';
export type { MetricRange } from './types';

// NO exportar fetchMetricsInternal
```

---

## Ejemplos avanzados

```typescript
// Conditional lazy load por feature flag
export async function loadReportsModule(enabled: boolean) {
  if (!enabled) return null;
  return import('./reports/ReportsApp');
}

// Plugin pattern para widgets de dashboard
export interface DashboardWidget {
  id: string;
  load: () => Promise<{ default: ComponentType }>;
}

export const widgetRegistry: DashboardWidget[] = [
  { id: 'revenue', load: () => import('./widgets/RevenueWidget') },
];
```

---

## Buenas prácticas

- Preferir **named exports** en libraries y features grandes.
- Evitar barrels gigantes que rompen tree-shaking — export granular.
- Path aliases consistentes (`@/features`, `@/shared`).
- `import type` para tipos (verbatimModuleSyntax en TS 5+).
- Un feature = una carpeta con API pública clara.

---

## Anti-patrones

- Circular dependencies (A importa B, B importa A) — extraer a `shared`.
- `export * from` indiscriminado en 20 archivos.
- Default exports anónimos difíciles de refactorizar.
- Lógica de negocio en archivos que solo deberían re-exportar.

---

## Ejercicio guiado

1. Crea estructura `src/features/contacts/{types.ts, api.ts, index.ts}`.
2. `api.ts` exporta `fetchContacts`; `index.ts` solo re-exporta API pública.
3. Importa desde `@/features/contacts` en `main.ts`.

---

## Laboratorio

**CRM modular (vanilla TS):** Separa en módulos ES:

- `features/contacts`
- `features/deals`
- `shared/ui`
- `shared/api-client`

Cada feature con `index.ts` barrel mínimo. Sin framework.

---

## Reto adicional

Detecta y resuelve una dependencia circular simulada entre `contacts` y `deals` (shared type + event bus mínimo en `shared/kernel`).

---

## Checklist

- [ ] Named vs default export — cuándo usar cada uno
- [ ] Configuré path aliases en tsconfig
- [ ] Entiendo dynamic import para code splitting
- [ ] Evito circular deps
- [ ] Laboratorio CRM modular iniciado/completado

---

**Siguiente:** [Día 3 — Closures](./dia-03-closures.md)
