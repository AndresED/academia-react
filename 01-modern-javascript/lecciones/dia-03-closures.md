# Día 3 — Closures

## Objetivo

Comprender closures para dominar hooks de React (especialmente `useEffect`, custom hooks, memoización) y evitar bugs clásicos de stale closures.

---

## Teoría detallada

Un **closure** es cuando una función "recuerda" las variables del scope léxico donde fue creada, aunque ese scope externo ya haya terminado.

```typescript
function createCounter(initial: number) {
  let count = initial;
  return {
    increment: () => ++count,
    get: () => count,
  };
}
```

### Closures en callbacks

```typescript
function setupHandlers(userId: string) {
  return {
    onSave: () => api.save(userId), // cierra sobre userId
  };
}
```

### Stale closure (preview React)

```typescript
// Conceptual — el bug que verás con useEffect + []
function makeStale() {
  let count = 0;
  const log = () => console.log(count);
  setTimeout(() => { count = 5; }, 1000);
  setTimeout(log, 2000); // ¿5 o 0? Depende del closure capturado
}
```

En React, el closure de cada render captura props/state de **ese** render. Por eso existen dependency arrays.

---

## Comparación con Angular

Angular con zone.js re-ejecuta change detection; los callbacks en templates se re-evalúan. En React funcional, **cada render es un snapshot** — los closures de event handlers ven el state del render donde se crearon, salvo refs o functional updates.

| Angular | React |
|---------|-------|
| Signals computed reactivos | useMemo / derived state |
| Async pipe suscribe | useEffect + cleanup |
| Servicios singleton stateful | Context / Zustand |

---

## Comparación con NestJS

NestJS request-scoped providers crean instancia por request — análogo a "scope por render" en React Server Components. Closures en middleware Express/Nest capturan config al bootstrap; en React capturan state por render.

```typescript
// Nest middleware factory — closure sobre config
export function rateLimit(opts: Options) {
  return (req, res, next) => { /* usa opts */ };
}
// Custom hook factory — mismo patrón mental
export function useDebouncedCallback(ms: number) {
  return useCallback(/* cierra ms */, [ms]);
}
```

---

## Casos empresariales

1. **Factory de API client** con token closure (refresh sin global).
2. **Event handlers** en grid editable que capturan row id.
3. **Custom hook `usePolling`** con interval id en closure + cleanup.

---

## Ejemplos básicos

```typescript
function multiply(factor: number) {
  return (value: number) => value * factor;
}
const double = multiply(2);
double(5); // 10
```

---

## Ejemplos intermedios

```typescript
// Module pattern — encapsulación pre-React
function createAuthStore() {
  let token: string | null = null;
  return {
    setToken: (t: string) => { token = t; },
    getToken: () => token,
    isAuthenticated: () => token !== null,
  };
}
export const authStore = createAuthStore();
```

---

## Ejemplos avanzados

```typescript
// Memoización manual (precursor de useMemo)
function memoize<T extends (...args: unknown[]) => unknown>(fn: T): T {
  const cache = new Map<string, ReturnType<T>>();
  return ((...args: Parameters<T>) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key)!;
    const result = fn(...args) as ReturnType<T>;
    cache.set(key, result);
    return result;
  }) as T;
}
```

---

## Buenas prácticas

- Asumir que cada handler cierra sobre su render — usar deps correctas en hooks.
- `useRef` para valores mutables que no deben disparar re-render.
- Functional updates: `setCount(c => c + 1)` cuando el nuevo state depende del anterior.
- Extraer custom hooks para encapsular closures complejas.

---

## Anti-patrones

- `useEffect(() => { ... }, [])` con props/state usados dentro — stale closure.
- Variables `let` compartidas entre renders fuera de React sin ref.
- Closures que retienen objetos grandes (memory leaks en subscriptions).

---

## Ejercicio guiado

Implementa `createFetcher(baseUrl: string)` que retorne `{ get, post }` cerrando sobre `baseUrl` y headers comunes.

---

## Laboratorio

**Sistema de tickets:** Factory `createTicketFilter(initial: Filter)` con métodos `setStatus`, `setAssignee`, `apply` que retornan función de filtrado pura sobre lista.

---

## Reto adicional

Implementa `once(fn)` y `debounce(fn, ms)` sin lodash. Explica qué variables mantiene cada closure.

---

## Checklist

- [ ] Explico qué es un closure con mis palabras
- [ ] Identifico stale closure en código de ejemplo
- [ ] Relaciono closures con custom hooks
- [ ] Completé factory createFetcher

---

**Siguiente:** [Día 4 — Event Loop](./dia-04-event-loop.md)
