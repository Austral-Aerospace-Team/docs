---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-003 — Alimentación

**Responsabilidad:** suministrar energía a [Sensado](mod-001-sensado.md) y [Control](mod-002-control.md). Responde a [FR-4](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Fuente | Provee la energía que necesitan los módulos. |
| Distribución | Lleva la alimentación desde la fuente hasta cada módulo. |

## Investigación actual

**Hecho de organización:** Cuchu es responsable de investigación de alimentación, para debatir propuestas. No implica una fuente ni una batería ya elegidas.

La regla de montaje de [NFR-3](../../requisitos-electronica.md) pide que la batería quede sujeta mecánicamente. El nivel 2 de respaldo de apogeo, si más adelante se adopta para LASC o IREC, pediría alimentación separada; eso todavía no está decidido. Ver [propuestas de apogeo](../../propuestas-apogeo.md).

## Opciones debatidas en la reunión de Electrónica

**La alimentación sigue sin definir** y requiere una investigación más a fondo. Ninguna opción está elegida ni descartada.

| Opción | Situación | Contras |
| --- | --- | --- |
| AA alcalinas | Debatida | Importantes; detalle `Por confirmar` |
| LiFePO4 (litio-ferrofosfato) | Debatida | Importantes; detalle `Por confirmar` |
| Alcalinas de 9 V | Debatida | Importantes; detalle `Por confirmar` |
| LiPo | En consideración, para evaluar más adelante | Sin analizar |

En el debate se vieron contras importantes en las tres primeras. Hay que documentarlos y profundizar el análisis de cada una antes de elegir o descartar.

## Pendientes

- Documentar los contras de AA alcalinas, LiFePO4 y alcalinas de 9 V, con fuente, y completar el análisis de cada una. Cuchu sigue la investigación.
- Evaluar LiPo más adelante con los mismos criterios.
- Conocer las necesidades de Sensado y Control antes de seleccionar la fuente y los componentes de distribución. El consumo depende del [controlador](../selecciones/sel-003-controlador.md), todavía sin elegir.
- Crear la nota de selección cuando haya una opción concreta y cargar su costo en el [presupuesto](../../presupuesto.md).
