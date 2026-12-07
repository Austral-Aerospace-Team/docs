---
tipo: requisitos-internos
categoria: Electrónica
estado: publicado
---

# Requisitos internos de electrónica — base modular

**Origen:** lista definida por el departamento de electrónica para el [próximo cohete](resumen.md). Los identificadores conservan el orden de la lista original. Cuando se confirme el reglamento aplicable, enlazar cada cláusula con el requisito que afecte.

## FR — Qué debe hacer el sistema

| ID | Función necesaria |
| --- | --- |
| FR-1 | Detectar el apogeo (el punto más alto del vuelo). Es la primera prioridad del sistema de control. |
| FR-2 | Obtener lecturas de un altímetro y un acelerómetro para la detección de apogeo. |
| FR-3 | Recuperación está a cargo de otro equipo. Queda pendiente que ese equipo indique qué necesita de electrónica; recién entonces se definirá si corresponde una función electrónica y cuál. |
| FR-4 | Alimentar la electrónica del cohete. |

## NFR — Qué condiciones debe cumplir

| ID    | Condición                                                                                                                                                                                    |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-1 | La arquitectura debe ser modular.                                                                                                                                                            |
| NFR-2 | Las placas deben poder ponerse y sacarse de un tubo, donde quedan apiladas una encima de otra con separación entre ellas. El tubo con las placas se instala como conjunto dentro del cohete. |
| NFR-3 | El montaje debe ser fácil, seguro y robusto.                                                                                                                                                 |
| NFR-4 | La distribución de la electrónica debe entrar en el espacio disponible. Faltan las medidas.                                                                                                  |
| NFR-5 | Probar el sistema de punta a punta en distintos entornos. Falta definir los entornos y los criterios de aprobación; todavía no hay resultados registrados.                                   |
| NFR-6 | Mantener versionado. Falta definir qué elementos se versionan juntos.                                                                                                                        |

### Ensayo en banco

Como parte de **NFR-5**, en una misma prueba el equipo debe poder observar **qué leyó el sistema, cuándo lo leyó y cuándo Control informó el apogeo** (o si no hubo aviso). Así se puede distinguir un problema en la lectura de uno en la interpretación. Queda por acordar cómo se van a observar esos datos y qué resultado se considerará aprobado.

Es una capacidad de ensayo: no exige una cuarta placa, una microSD, una antena ni almacenamiento de datos en vuelo.

## Mejoras deseables

- Telecomunicación y/o almacenamiento de datos.
- Redundancia en sistemas críticos.
- Bahía de montaje de placas.
- Mayor robustez de la fuente de alimentación.
- Protección del sistema frente a picos y ruido eléctrico.

## Decisiones pendientes

- **Fabricación:** ¿placa de circuito impreso (PCB) o placa perforada? Falta confirmar si hay un patrocinador para la fabricación.
- **Reglamento:** ¿a qué edición y categoría se presentará esta iteración? Revisar las [fuentes de las competencias](../../competencias/competencias.md) antes de fijar requisitos externos.
