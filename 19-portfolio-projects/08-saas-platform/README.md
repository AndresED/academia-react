# Proyecto 8 — SaaS Platform

## Descripción

Next.js App Router: marketing (SSG), auth, billing UI, dashboard (SSR + RSC).

## Features

- Landing + pricing
- Sign up / login (Clerk o Auth.js)
- Stripe checkout UI
- Dashboard con server components para reports

## Arquitectura

```mermaid
graph LR
  Marketing[SSG Marketing] --> Auth
  Auth --> App[SSR Dashboard]
  App --> RSC[Server Components Reports]
  App --> Client[Client Charts]
```

## Historias de usuario

- US-1: Signup → onboarding → trial
- US-2: Upgrade plan
- US-3: View usage dashboard

## Métricas

- LCP < 2.5s marketing
- TTI razonable en dashboard
