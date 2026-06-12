# Día 4 — Event Loop

## Objetivo

Entender call stack, task queue, microtask queue y cómo React 18 usa scheduling — base para debugging de UI congelada, batching y Concurrent Features.

---

## Teoría detallada

JavaScript es **single-threaded**. El **event loop** coordina ejecución de código síncrono, macrotasks y microtasks.

### Orden de ejecución (simplificado)

1. Código síncrono (call stack)
2. **Microtasks**: `Promise.then`, `queueMicrotask`, `MutationObserver`
3. **Macrotasks**: `setTimeout`, `setInterval`, I/O, UI events

```typescript
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// 1, 4, 3, 2
```

### Implicaciones en UI

- Operaciones pesadas síncronas **bloquean** el hilo — no hay repaint.
- React 18 **automatic batching** agrupa setState en promises/timeouts.
- `startTransition` marca updates de baja prioridad (Concurrent mode).

### requestAnimationFrame

Para animaciones suaves — corre antes del repaint, no es microtask.

---

## Comparación con Angular

Angular Zone.js parchea APIs async para disparar change detection automáticamente. React no — **tú** decides cuándo re-renderiza el state. Entender el event loop explica por qué a veces "no veo el loading" hasta que termina un bloque síncrono.

| Angular (Zone) | React |
|----------------|-------|
| CD tras cualquier async | Re-render solo con setState/dispatch |
| NgZone.runOutsideAngular | Evitar setState innecesario |
| onStable | useEffect post-paint |

---

## Comparación con NestJS

NestJS corre en Node — mismo event loop en el servidor. En handlers async, no bloquees el thread con CPU sync (usa workers). En frontend, el equivalente es **Web Workers** para cálculo pesado.

```typescript
// Nest: no hacer JSON.parse gigante en loop sync sin chunking
// React: mover agregación pesada a worker o useMemo + defer
```

---

## Casos empresariales

1. **Dashboard** con 10k filas: parse CSV sync congela UI — chunk con `setTimeout(0)` o worker.
2. **Autoguardado** debounced: entender que timers van a macrotask queue.
3. **Waterfall de APIs**: parallelizar con `Promise.all` vs secuencial.

---

## Ejemplos básicos

```typescript
function blockMainThread(ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end) { /* spin */ }
}
// blockMainThread(3000) — UI muerta 3s
```

---

## Ejemplos intermedios

```typescript
async function processInChunks<T>(
  items: T[],
  chunkSize: number,
  process: (item: T) => void
): Promise<void> {
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    chunk.forEach(process);
    await new Promise(r => setTimeout(r, 0)); // cede al event loop
  }
}
```

---

## Ejemplos avanzados

```typescript
// Scheduler naive — prioridad (concepto Fiber simplificado)
type Task = { priority: number; run: () => void };
const queue: Task[] = [];

function schedule(task: Task) {
  queue.push(task);
  queue.sort((a, b) => b.priority - a.priority);
  queueMicrotask(flush);
}

function flush() {
  const task = queue.shift();
  task?.run();
  if (queue.length) queueMicrotask(flush);
}
```

---

## Buenas prácticas

- No bloquear main thread >50ms (RAIL model).
- Preferir `async/await` + chunking para datasets grandes.
- Usar React DevTools Profiler para correlacionar jank con renders.
- Debounce/throttle eventos de scroll/resize.

---

## Anti-patrones

- `await` en loop secuencial cuando las requests son independientes.
- `JSON.parse` de MB de datos en el render path.
- `setState` en loop tight sin batching consciente (menos issue en React 18+).
- Confiar en `setTimeout(fn, 0)` para "arreglar" race conditions sin entender por qué.

---

## Ejercicio guiado

Predice el orden de salida de 8 líneas mezclando sync, Promise, setTimeout. Verifica en Node/browser. Documenta en comentarios.

---

## Laboratorio

**Dashboard financiero:** Importa 5000 transacciones mock. Implementa:

1. Versión sync (mide tiempo con `performance.now()`).
2. Versión chunked async que no congela UI >100ms por frame.
3. Muestra progress bar actualizada entre chunks.

---

## Reto adicional

Implementa un `Scheduler` mínimo con cola de prioridad alta/baja. Simula 20 tasks y loguea orden.

---

## Checklist

- [ ] Explico microtask vs macrotask
- [ ] Predigo orden de ejecución en snippet dado
- [ ] Sé por qué bloquear el main thread es malo
- [ ] Relaciono event loop con React batching
- [ ] Laboratorio chunked processing completado

---

**Siguiente:** [Día 5 — Async Programming](./dia-05-async-programming.md)
