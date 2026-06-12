# Proyecto 4 — Ecommerce

## Descripción

Tienda online: catálogo, carrito, checkout UI — state management comparado documentado en ADR.

## Arquitectura

```mermaid
graph TB
  Catalog --> ProductDetail
  ProductDetail --> CartStore
  CartStore --> Checkout
  Checkout --> PaymentUI
```

## ADR requerido

Documento `docs/adr-001-state-management.md` comparando Zustand vs RTK con decisión final.

## Historias de usuario

- US-1: Browse catálogo con filtros
- US-2: Añadir al carrito con persistencia
- US-3: Checkout multi-step
- US-4: Order confirmation

## Métricas

- Optimistic add-to-cart
- MSW para tests integración checkout
