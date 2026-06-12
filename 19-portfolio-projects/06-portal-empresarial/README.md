# Proyecto 6 — Portal Empresarial

## Descripción

Intranet modular: HR, Finance, IT — nested routes, RBAC, layout compartido.

## Arquitectura

```mermaid
graph TB
  Shell[App Shell] --> HR
  Shell --> Finance
  Shell --> IT
  Shell --> AuthGuard
  AuthGuard --> RoleBasedNav
```

## Roles

| Rol | Acceso |
|-----|--------|
| employee | HR self-service |
| finance | Finance module |
| admin | All + settings |

## Historias de usuario

- US-1: Login redirect a home por rol
- US-2: Deep link a `/finance/reports/:id` protegido
- US-3: Breadcrumb navigation

## Roadmap

Módulo 06 + Design System del proyecto 5.
