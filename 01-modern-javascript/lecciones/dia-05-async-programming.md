# Día 5 — Async Programming

## Objetivo

Dominar Promises, async/await, error handling, parallelismo controlado y patrones que trasladarás a TanStack Query y Server Actions.

---

## Teoría detallada

### Promises

Estados: pending → fulfilled | rejected.

```typescript
fetch('/api/users')
  .then(r => r.json())
  .then(data => console.log(data))
  .catch(err => console.error(err))
  .finally(() => console.log('done'));
```

### async/await

Azúcar sintáctico — **siempre** retorna Promise.

```typescript
async function loadUsers(): Promise<User[]> {
  const res = await fetch('/api/users');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
```

### Parallelismo

```typescript
const [users, orders] = await Promise.all([
  fetchUsers(),
  fetchOrders(),
]);
```

### Promise.allSettled

Cuando necesitas todos los resultados aunque algunos fallen.

### AbortController

Cancelación de fetch (crítico en useEffect cleanup).

```typescript
const ctrl = new AbortController();
fetch(url, { signal: ctrl.signal });
ctrl.abort(); // en cleanup
```

### Error handling

- try/catch en async functions
- Error boundaries en React (UI) — no capturan async fuera de render
- Result type pattern desde backend:

```typescript
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };
```

---

## Comparación con Angular

| Angular | React / TS |
|---------|--------------|
| RxJS Observables | Promises + TanStack Query / SWR |
| `switchMap`, `catchError` | AbortController + query invalidation |
| Async pipe auto-subscribe | Manual en useEffect o library |
| HttpClient interceptors | Axios/fetch interceptors |

**Migración mental:** Observable streams → async state machines en hooks o query cache.

---

## Comparación con NestJS

Patrones casi idénticos en services:

```typescript
// Nest service
async findAll(): Promise<User[]> {
  return this.repo.find();
}

// React data layer (fase 8)
export async function fetchUsers(): Promise<User[]> {
  const res = await apiClient.get('/users');
  return res.data;
}
```

Nest exception filters ≈ mapeo de errores HTTP a UI toasts + error boundaries.

---

## Casos empresariales

1. **Checkout ecommerce**: parallel fetch inventory + shipping rates; allSettled para degradación parcial.
2. **Retry con backoff** en integración ERP inestable.
3. **Cancelación** al cambiar de página en búsqueda de pacientes (portal clínico).

---

## Ejemplos básicos

```typescript
async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  let last: unknown;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      await new Promise(r => setTimeout(r, 1000 * 2 ** i));
    }
  }
  throw last;
}
```

---

## Ejemplos intermedios

```typescript
async function fetchWithTimeout(
  url: string,
  ms: number,
  init?: RequestInit
): Promise<Response> {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(id);
  }
}
```

---

## Ejemplos avanzados

```typescript
// Semaphore — limitar concurrencia (bulk import CRM)
class Semaphore {
  private queue: (() => void)[] = [];
  constructor(private permits: number) {}

  async acquire(): Promise<Release> {
    if (this.permits > 0) {
      this.permits--;
      return () => this.release();
    }
    await new Promise<void>(r => this.queue.push(r));
    this.permits--;
    return () => this.release();
  }

  private release() {
    this.permits++;
    this.queue.shift()?.();
  }
}

type Release = () => void;

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const sem = new Semaphore(concurrency);
  return Promise.all(
    items.map(async item => {
      const release = await sem.acquire();
      try {
        return await fn(item);
      } finally {
        release();
      }
    })
  );
}
```

---

## Buenas prácticas

- Siempre manejar errores de red y HTTP !== 2xx.
- Cancelar requests obsoletos (race conditions en búsqueda).
- Timeout en integraciones externas.
- Tipar respuestas; validar con Zod en boundary.
- Log estructurado sin PII.

---

## Anti-patrones

- async useEffect sin cleanup/cancel.
- `await` secuencial en bucles cuando podrían ser parallel con límite.
- Tragar errores: `catch (e) {}`.
- Fetch en cada render del componente.
- Ignorar `res.ok`.

---

## Ejercicio guiado

Implementa `loadDashboardData()` que en paralelo obtenga KPIs, alertas y actividad reciente. Si alertas falla, retorna KPIs + actividad con `alerts: []` y flag `partial: true`.

---

## Laboratorio

**API cliente empresarial (vanilla TS):**

- Clase `ApiClient` con baseUrl, headers auth, timeout, retry
- Métodos `get/post/patch/delete`
- Interceptor de errores que normaliza a `ApiError`
- Tests manuales contra JSONPlaceholder

---

## Reto adicional

Implementa cola de requests con deduplicación por key (mismo GET en vuelo no se duplica) — precursor de TanStack Query.

---

## Checklist

- [ ] async/await + try/catch fluido
- [ ] Promise.all vs allSettled — cuándo usar
- [ ] AbortController para cancelación
- [ ] Retry con backoff implementado
- [ ] ApiClient del laboratorio completado
- [ ] Listo para Fase 2 — React Fundamentals

---

**Proyecto módulo:** [Dashboard básico](../proyecto/dashboard-basico/README.md)
