# Laboratorio — CRM de Contactos (Vanilla TypeScript)

## Escenario empresarial

Startup B2B necesita un MVP de CRM sin framework: listar contactos, filtrar por empresa, ver detalle y registrar actividad. El backend (NestJS) ya expone REST; tú construyes el cliente y la UI mínima con DOM API o templates literales.

## Objetivos de aprendizaje

- ES Modules con arquitectura feature-based
- Closures en filtros y handlers
- Async con cancelación al cambiar filtro
- Event loop: render de lista grande sin bloquear

## Requisitos funcionales

1. Listado paginado de contactos (mock o JSONPlaceholder `/users` adaptado)
2. Búsqueda debounced (300ms)
3. Filtro por company/department
4. Panel detalle lateral
5. Loading, error y empty states

## Estructura sugerida

```
lab-crm/
├── src/
│   ├── features/
│   │   └── contacts/
│   │       ├── api.ts
│   │       ├── filters.ts
│   │       ├── render.ts
│   │       └── index.ts
│   ├── shared/
│   │   ├── api-client.ts
│   │   └── debounce.ts
│   └── main.ts
├── index.html
└── package.json
```

## Criterios de aceptación

- [ ] Sin variables globales mutables
- [ ] ApiClient reutilizable con timeout
- [ ] Búsqueda cancela request anterior
- [ ] Lista 500+ items con chunk render
- [ ] TypeScript strict sin `any`

## Entrega

Repo o carpeta `01-modern-javascript/laboratorios/entregas/tu-nombre/lab-crm/`

Indica **"Completé el laboratorio"** para revisión Modo Mentor.

## Tiempo estimado

6-8 horas
