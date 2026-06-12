# Guía de expansión del contenido

## Estado actual

| Módulo | Lecciones completas | README | Proyecto |
|--------|----------------------|--------|----------|
| 00 | Roadmap completo | ✅ | — |
| 01 | 5/5 días | ✅ | ✅ |
| 02 | 1/5 días | ✅ | ✅ |
| 03-17 | Índice en README | ✅ | En README |
| 18 | Entrevistas completas | ✅ | — |
| 19 | 9 proyectos documentados | ✅ | ✅ |
| 20 | Semana 1 ejemplo | ✅ | — |

## Cómo generar lecciones faltantes

1. Copia [LESSON-TEMPLATE.md](../LESSON-TEMPLATE.md)
2. Nómbrala `dia-XX-tema.md` en `lecciones/`
3. Pide al mentor: *"Genera lección completa módulo 03 día 1 useState"*
4. Enlaza desde el README del módulo

## Orden de prioridad para generar

1. Módulos 02-03 (fundamentos React)
2. Módulos 05, 08, 09 (state, data, testing)
3. Módulos 10-12 (Next + arquitectura)
4. Resto + semanas content-creation 2-30

## Convenciones

- Español técnico
- Siempre: comparación Angular + NestJS
- Laboratorios = escenarios CRM/ERP/SaaS
- Código TypeScript strict, sin `any` en ejemplos

## Prompt recomendado

```
Genera la lección día N del módulo XX con todas las secciones:
Objetivo, Teoría, Angular, NestJS, casos empresariales,
ejemplos básico/intermedio/avanzado, buenas prácticas,
anti-patrones, ejercicio, laboratorio, reto, checklist.
```
