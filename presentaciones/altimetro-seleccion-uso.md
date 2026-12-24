---
tipo: presentacion
area: Electrónica
estado: publicado
fecha: 2026-12-23
---

# Altímetro: qué sensor y cómo usarlo

Charla corta · 5 a 10 minutos

Un barómetro que podamos probar en la mesa.

**Resultado de la reunión:** elegimos el BMP390. Plan B, si no se consigue: BMP388. Ver [SEL-001](../iteraciones/base-modular/electronica/selecciones/sel-001-altimetro.md).

---

## Qué le pedimos

- Leer la altura y avisar cuando el cohete llega arriba.
- Meta interna: unos 1 a 1,5 km. No es un requisito de reglamento.
- Empezamos por un barómetro: mide la altura, que es lo que marca el apogeo.
- El acelerómetro se lee. En este primer paso no reemplaza al altímetro.

Detalle: [propuestas de apogeo](../iteraciones/base-modular/propuestas-apogeo.md).

---

## Sensores para mirar en la mesa

| ![BMP390](img/bmp390.jpg) | ![BMP388](img/bmp388.jpg) | ![MS5611](img/ms5611.png) |
| :---: | :---: | :---: |
| **BMP390**<br>~10–12 USD | **BMP388**<br>~9–10 USD | **MS5611**<br>~4–15 USD |

- **BMP390 (~10–12 USD)** y **BMP388 (~9–10 USD):** poco ruido. Para ensayar en la mesa, usar el módulo armado y taparlo de la luz fuerte.
- **MS5611 (~4–15 USD):** muy usado. Hay que corregir la lectura con la temperatura, y comprar un módulo trazable.
- Stock local: `Por confirmar`. Elegido: BMP390; plan B: BMP388. El MS5611 queda como alternativa comparada. (Precios orientativos internacionales).

---

## Si no hay stock

| ![DPS368](img/dps368.png) | ![BMP280](img/bmp280.jpg) |
| :---: | :---: |
| **DPS368**<br>~12–15 USD | **BMP280**<br>~1,5–6 USD |

- Plan B acordado: BMP388. Estas son otras alternativas comparadas.
- **DPS368 (~12–15 USD):** alternativa moderna, si no aparecen BMP388, BMP390 o MS5611.
- **BMP280 (~1,5–6 USD):** más ruidoso, y Bosch ya no lo recomienda para diseños nuevos.
- El BMP280 sirve solo para probar en la mesa, si no queda otra opción.
- Stock local de todos estos módulos: `Por confirmar`. (Precios orientativos internacionales).

---

## Qué no usar para el apogeo

- **BMP180 (~0,5–6 USD):** obsoleto, descartado.

![Qué no usar para detectar el apogeo](img/no-usar.svg)

---

## Cómo sabe que llegó arriba

![Curva de vuelo con las etapas y el disparo seguro después de la cima](img/curva-apogeo.svg)

- El filtro tira un salto suelto, para que el ruido no parezca la cima.
- No dispara mientras sube. Espera la bajada: 0,5 a 1 s después son unos 5 a 10 m/s, un orden de magnitud.

---

## Si el altímetro falla

![Nivel 1 con timer y nivel 2 con dos canales, combinados en OR](img/respaldo-or.svg)

- **OR:** alcanza con que uno avise. No hace falta que los dos digan que sí.
- **Nivel 1:** un reloj en el mismo micro. **Nivel 2:** dos equipos separados; el segundo espera 1 a 2 s.
- El nivel 2 no hace falta para la primera prueba en tierra, salvo que lo decidamos.

---

## Los agujeros del tubo

![Puertos estáticos: vista lateral, corte, mamparo y sensor sin luz directa](img/puertos-estaticos.svg)

- Si el tubo no tiene agujeros, el aire queda encerrado y la altura deja de seguir al vuelo.
- 3 o 4 agujeros parejos, bajo la ojiva, sin rebabas. Mamparo sellado y chip sin sol directo.
- El tamaño exacto espera las medidas de la bahía. Ver [puertos estáticos](../iteraciones/base-modular/puertos-estaticos.md).

---

## Qué vuela y cómo lo probamos

![Comparación entre protoboard, que no vuela, y montaje soldado, que sí vuela](img/montaje-tierra.svg)

- No vuela: protoboard, cables sueltos o batería sin sujetar.
- Sí vuela: soldado, conectores con traba y batería sujeta.
- Antes de volar: sacudir, probar continuidad y ver la altura en la mesa. Todavía no hay resultados.

---

## Qué decidimos y qué falta

- **Decidido:** BMP390; si no se consigue, BMP388.
- **Propuesta previa a la reunión:** comparar en la mesa un BMP390 o BMP388 con un MS5611 trazable; sin stock, DPS368, y BMP280 solo para la mesa.
- **Falta elegir el primer método.** Proponemos mirar si la altura dejó de subir.
- **Falta coordinar los agujeros** con Pomi, jefe del equipo, y pedir las medidas a Estructura.
- **Falta preguntar** a Recuperación cómo quiere el aviso de disparo.

Fotos: Adafruit Industries, CC BY-SA 3.0; Boardoza, CC BY-SA 4.0; Infineon Technologies AG, MIT. [Créditos](img/CREDITOS.md).
