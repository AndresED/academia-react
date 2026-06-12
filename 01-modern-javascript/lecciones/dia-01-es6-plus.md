# Día 1 — ES6+ (JavaScript Moderno)

## Objetivo

Dominar las características de ES6+ que React y el ecosistema moderno asumen como base: destructuring, spread/rest, arrow functions, template literals, optional chaining, nullish coalescing y colecciones (`Map`, `Set`). Al finalizar, podrás leer y escribir código React idiomático sin fricción.

---

## Teoría detallada

### Destructuring

Extrae valores de arrays u objetos en variables independientes. En React es omnipresente para props y hooks:

```typescript
const { name, email, ...rest } = user;
const [first, second, ...others] = items;
```

### Spread y Rest

- **Spread (`...`)**: expande iterables (copiar arrays/objetos, pasar props).
- **Rest (`...`)**: agrupa el resto en parámetros o destructuring.

```typescript
const updated = { ...state, count: state.count + 1 };
function sum(...numbers: number[]) { return numbers.reduce((a, b) => a + b, 0); }
```

### Arrow Functions

Sintaxis concisa. **No tienen `this` propio** — relevante en callbacks pero en React funcional casi no importa porque no usas `this` en componentes.

```typescript
const double = (n: number) => n * 2;
items.map(item => item.id);
```

### Template Literals

Strings multilínea e interpolación:

```typescript
const msg = `Usuario ${user.name} tiene ${user.orders.length} pedidos`;
```

### Optional Chaining (`?.`) y Nullish Coalescing (`??`)

```typescript
const city = user?.address?.city ?? 'Sin ciudad';
// ?? solo cae al default si null/undefined (no con 0 o '')
```

### `const` / `let` vs `var`

Nunca uses `var`. `const` por defecto; `let` cuando reasignas.

### Colecciones modernas

- **`Map`**: claves de cualquier tipo, orden de inserción.
- **`Set`**: valores únicos.

Útiles en caches locales antes de introducir state management.

### Iteración

`for...of` sobre iterables; `Array.from`, `Object.entries`, `Object.values`.

---

## Comparación con Angular

| Concepto | Angular (TS) | ES6+ en React |
|----------|--------------|---------------|
| Props/Inputs | `@Input() user: User` | Destructuring en parámetros del componente |
| Inmutabilidad | Signals / inmutabilidad en change detection | Spread para nuevo estado (useState) |
| Decorators | `@Component`, `@Injectable` | No existen; funciones y módulos ES |
| Templates | `*ngFor`, `*ngIf` | `.map()`, ternarios, `&&` en JSX |
| DI | Constructor injection | Context, props, hooks custom |

**Insight para backend dev:** Angular es un framework completo con opiniones fuertes (módulos, DI, templates). React es una librería de UI; ES6+ es tu "lenguaje de pegamento" directo en el JSX.

---

## Comparación con NestJS

| NestJS | ES6+ / React |
|--------|--------------|
| DTOs con class-validator | Objetos plain + Zod en runtime |
| `@Body()`, `@Param()` destructuring implícito | Destructuring explícito de props/params |
| Spread en merge de configs | Spread en merge de state |
| `async/await` en services | Igual en handlers y data fetching |
| Modules con exports | ES Modules `import/export` |

En NestJS separas capas; en React el equivalente temprano es separar **funciones puras** (dominio) de **componentes** (UI) usando ES modules.

---

## Casos empresariales

1. **Normalización de API**: destructuring de respuestas anidadas de ERP (`data.customer.billing.address`).
2. **Merge de filtros en dashboard**: spread de `filters` al aplicar filtro nuevo sin mutar estado.
3. **Configuración por entorno**: optional chaining en feature flags anidados.
4. **Deduplicación de IDs**: `Set` para tags únicos en sistema de tickets.

---

## Ejemplos básicos

```typescript
// Destructuring de props (patrón React)
interface ButtonProps { label: string; onClick: () => void; disabled?: boolean }
function Button({ label, onClick, disabled = false }: ButtonProps) {
  return { label, onClick, disabled }; // conceptual
}

// Copia inmutable
const user = { id: 1, name: 'Ana', roles: ['admin'] };
const userWithRole = { ...user, roles: [...user.roles, 'editor'] };
```

---

## Ejemplos intermedios

```typescript
// Agrupar por departamento (pre-React, lógica pura)
interface Employee { id: string; dept: string; salary: number }

function groupByDept(employees: Employee[]): Map<string, Employee[]> {
  return employees.reduce((map, emp) => {
    const list = map.get(emp.dept) ?? [];
    map.set(emp.dept, [...list, emp]);
    return map;
  }, new Map<string, Employee[]>());
}

// Defaults seguros desde API parcial
interface ApiUser { profile?: { displayName?: string; avatar?: string } }
function displayName(user: ApiUser): string {
  return user.profile?.displayName ?? 'Usuario anónimo';
}
```

---

## Ejemplos avanzados

```typescript
// Pipeline funcional para transformar payload de facturación
type Invoice = { lines: { sku: string; qty: number; price: number }[] };

const total = (inv: Invoice) =>
  inv.lines.reduce((sum, l) => sum + l.qty * l.price, 0);

const skus = (inv: Invoice) => [...new Set(inv.lines.map(l => l.sku))];

// Composición con rest parameters
const mergeFilters = <T extends object>(base: T, ...patches: Partial<T>[]) =>
  patches.reduce((acc, p) => ({ ...acc, ...p }), base);
```

---

## Buenas prácticas

- Preferir `const` y spreads para inmutabilidad (prepara useState y Redux).
- Usar `??` en lugar de `||` cuando `0` o `''` son válidos.
- Tipar destructuring con interfaces (TypeScript).
- Extraer lógica pesada a funciones puras en archivos `.ts` separados.
- Nombrar rest props conscientemente: `{ className, ...rest }` para forwarding.

---

## Anti-patrones

- Mutar objetos/arrays directamente: `state.items.push(x)`.
- Abusar de optional chaining sin manejar el caso ausente en UI.
- Arrow functions innecesarias en hot paths sin medir (raro en apps CRUD).
- `any` al destructuring respuestas API — define tipos o `unknown` + narrow.
- Default con `||` cuando el valor legítimo es `0`: `count || 10` falla si count es 0.

---

## Ejercicio guiado

**Duración:** 45 min

1. Crea `src/domain/invoice.ts` con tipos `Invoice`, `InvoiceLine`.
2. Implementa `calculateTotal(invoice)` y `getUniqueSkus(invoice)` sin mutar entrada.
3. Implementa `applyDiscount(invoice, percent)` retornando nuevo objeto.
4. Escribe 3 tests manuales en consola con `console.assert`.

**Solución guía:** ver `ejercicios/dia-01-solution.ts` (intenta antes de mirar).

---

## Laboratorio

**Escenario:** Dashboard financiero — agregación de transacciones por categoría.

Implementa en vanilla TS:

- `aggregateByCategory(transactions: Transaction[]): Map<Category, number>`
- `topCategories(map: Map<Category, number>, n: number): [Category, number][]`
- Usa solo ES6+ (sin librerías).

Entrega: archivo `lab-financial-aggregate.ts` + prueba manual.

---

## Reto adicional

Implementa una función `deepMerge(a, b)` shallow-safe para configs de dashboard (un nivel de anidación en `theme` y `filters`). Sin librerías externas. Considera arrays: ¿reemplazar o concatenar? Documenta tu decisión en un comentario.

---

## Checklist

- [ ] Uso destructuring en objetos y arrays con confianza
- [ ] Diferencio spread vs rest
- [ ] Uso `?.` y `??` correctamente
- [ ] Evito mutación directa de datos
- [ ] Conozco Map/Set y cuándo usarlos
- [ ] Completé el ejercicio guiado
- [ ] Completé el laboratorio o marqué para revisión con Modo Mentor

---

**Siguiente:** [Día 2 — Modules](./dia-02-modules.md)
