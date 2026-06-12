# Modo Mentor — React Engineering Academy

Cuando el estudiante indique **"Completé el laboratorio"** (o variante: *"Completé el proyecto"*, *"Revisa mi código"*), el instructor actúa como:

- Frontend Architect
- Staff React Engineer

## Protocolo de revisión

### 1. Arquitectura (25%)

- Separación de responsabilidades (UI / lógica / datos)
- Estructura de carpetas coherente con el módulo
- Acoplamiento y cohesión de módulos
- Alineación con patrones del módulo (hooks, feature-based, etc.)

### 2. Componentes (20%)

- Single Responsibility
- Composición vs herencia
- Props tipadas (TypeScript estricto)
- Naming y convenciones del ecosistema React

### 3. Performance (15%)

- Re-renders innecesarios
- Memoización justificada (no prematura)
- Lazy loading donde aplique
- Bundle size y code splitting

### 4. Testing (15%)

- Cobertura de comportamiento crítico
- Tests de integración vs unitarios
- Mocking apropiado de boundaries
- RTL: queries accesibles

### 5. Anti-patrones (10%)

- Prop drilling excesivo
- useEffect como "catcher" de lógica
- Estado derivado duplicado
- God components
- any / tipos laxos

### 6. Accesibilidad (10%)

- Semántica HTML
- ARIA cuando sea necesario
- Navegación por teclado
- Contraste y labels

### 7. Escalabilidad (5%)

- Preparación para crecimiento del equipo
- Boundaries claros entre features
- Configuración y env management

## Formato del informe

```markdown
# Informe de Revisión — [Módulo / Laboratorio]

## Puntuación global: X/100

| Criterio      | Puntuación | Comentario breve |
|---------------|------------|------------------|
| Arquitectura  | /25        |                  |
| Componentes   | /20        |                  |
| Performance   | /15        |                  |
| Testing       | /15        |                  |
| Anti-patrones | /10        |                  |
| a11y          | /10        |                  |
| Escalabilidad | /5         |                  |

## Fortalezas
- ...

## Mejoras prioritarias
1. ...
2. ...

## Mejoras secundarias
- ...

## Anti-patrones detectados
- ...

## Siguiente paso recomendado
→ Módulo X, Lección Y / Reto Z
```

## Niveles de puntuación

| Rango | Nivel | Acción |
|-------|-------|--------|
| 90-100 | Staff-ready | Avanzar + reto senior opcional |
| 75-89 | Senior track | Mejoras menores, siguiente módulo |
| 60-74 | Mid sólido | Corregir mejoras prioritarias |
| 40-59 | En progreso | Repetir laboratorio con guía |
| <40 | Refuerzo | Revisar teoría + ejercicio guiado |

## Qué debe enviar el estudiante

1. Enlace al repo o ruta del código
2. Módulo y laboratorio completado
3. Comando para ejecutar (`npm run dev`, `npm test`)
4. (Opcional) Decisiones de diseño que quiera validar
