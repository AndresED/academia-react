# Proyecto 7 — Microfrontend

## Descripción

Shell host + 2 remotes (Module Federation): billing y support.

## Arquitectura

```
apps/
  shell/
  billing-mfe/
  support-mfe/
packages/
  shared-config/
```

## Casos de uso

1. Shell carga remote on demand por ruta
2. Shared react/react-dom singleton
3. Independent deploy billing sin redeploy shell

## Riesgos documentados

Version skew, shared state, CSS collisions — mitigaciones en README.

## Graduación

- [ ] 3 apps deployadas
- [ ] CI pipeline por remote
- [ ] Diagrama sequence de carga remote
