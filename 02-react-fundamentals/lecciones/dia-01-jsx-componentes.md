# Día 1 — JSX y Componentes

## Objetivo

Escribir componentes funcionales con JSX y TypeScript, entender la relación entre UI declarativa y el modelo mental de NestJS controllers + DTOs de respuesta.

---

## Teoría detallada

### JSX no es HTML

JSX compila a `React.createElement`. Es JavaScript con azúcar sintáctico.

```tsx
const element = <h1 className="title">Hola, {user.name}</h1>;
```

Reglas clave:

- Un componente retorna **un** elemento raíz (o Fragment `<>...</>`)
- `className` en lugar de `class`
- JavaScript expressions en `{ }`
- Componentes con **PascalCase**, tags HTML **lowercase**

### Componente funcional

```tsx
interface GreetingProps {
  name: string;
}

export function Greeting({ name }: GreetingProps) {
  return <p>Hola, {name}</p>;
}
```

### Fragment

```tsx
return (
  <>
    <header>...</header>
    <main>...</main>
  </>
);
```

### StrictMode

En desarrollo, React monta/desmonta dos veces para detectar side effects — normal, no es bug.

---

## Comparación con Angular

| Angular | React |
|---------|-------|
| Template `.html` separado | JSX colocalizado |
| `@Component({ selector, template })` | Función que retorna JSX |
| `{{ interpolation }}` | `{ expression }` |
| `*ngIf`, `*ngFor` | `{cond && <X/>}`, `.map()` |
| Módulo declara componentes | Import ES directo |

Angular separa concerns en archivos; React colocaliza — **el componente es la unidad**.

---

## Comparación con NestJS

| NestJS | React |
|--------|-------|
| Controller method retorna DTO | Component retorna ReactNode (VIRTUAL view) |
| `@Get()` routing declarativo | Routing en fase 6 (React Router) |
| ValidationPipe en entrada | Props tipadas + runtime Zod en forms |
| Injectable service | Custom hooks / Context (fases posteriores) |

**Analogía:** Un componente es como un **handler delgado**: recibe input (props), delega lógica (hooks/services), renderiza output (JSX).

---

## Casos empresariales

1. **Header corporativo** reutilizable en portal con logo, nav, user menu.
2. **Empty state** en listado CRM cuando no hay leads.
3. **Status badge** para tickets (open, in progress, closed).

---

## Ejemplos básicos

```tsx
export function StatusBadge({ status }: { status: 'open' | 'closed' }) {
  const color = status === 'open' ? 'green' : 'gray';
  return <span style={{ color }}>{status}</span>;
}
```

---

## Ejemplos intermedios

```tsx
interface PageLayoutProps {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function PageLayout({ title, actions, children }: PageLayoutProps) {
  return (
    <div className="page">
      <header className="page__header">
        <h1>{title}</h1>
        {actions}
      </header>
      <div className="page__body">{children}</div>
    </div>
  );
}
```

---

## Ejemplos avanzados

```tsx
// Render prop slot pattern (preview fase 13)
interface DataPanelProps<T> {
  title: string;
  data: T;
  render: (data: T) => React.ReactNode;
}

export function DataPanel<T>({ title, data, render }: DataPanelProps<T>) {
  return (
    <section aria-labelledby={`panel-${title}`}>
      <h2 id={`panel-${title}`}>{title}</h2>
      {render(data)}
    </section>
  );
}
```

---

## Buenas prácticas

- Props interface por componente exportado
- Componentes pequeños y con nombre descriptivo
- Colocalizar estilos (CSS modules) con componente
- Evitar lógica de negocio pesada en JSX — extraer a funciones
- `children: React.ReactNode` tipado explícito

---

## Anti-patrones

- Componentes anónimos default export (`export default () => ...`) — dificulta debugging
- Lógica imperativa DOM (`document.getElementById`) — anti-React
- JSX enorme sin extraer subcomponentes
- Inline objects/functions masivos en props (causa re-renders — ver fase 3)

---

## Ejercicio guiado

1. `npm create vite@latest todo-app -- --template react-ts`
2. Crea `components/Header.tsx`, `TodoListPlaceholder.tsx`
3. `App.tsx` compone layout con título "Mis tareas"
4. Tipa todas las props

---

## Laboratorio

**Widget KPI empresarial:** Componente `KpiCard` con props `label`, `value`, `delta`, `trend: 'up'|'down'`. Componer grid de 4 KPIs en dashboard mock.

---

## Reto adicional

Implementa `Alert` con variantes `info | warning | error` usando discriminated union en props y render condicional de icono.

---

## Checklist

- [ ] JSX vs HTML — diferencias clave
- [ ] Componente funcional tipado creado
- [ ] Fragment cuando necesito múltiples hijos
- [ ] Ejercicio Vite completado
- [ ] KpiCard laboratorio completado

---

**Siguiente:** [Día 2 — Props](./dia-02-props.md)
