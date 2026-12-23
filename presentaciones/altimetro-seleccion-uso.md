---
tipo: presentacion
area: Electrónica
estado: publicado
fecha: 2026-12-23
---

# Altímetro: qué sensor y cómo usarlo

Charla corta · 5 a 10 minutos

Un barómetro que podamos probar en la mesa. Todavía no hay un sensor elegido.

---

## Qué le pedimos

- Leer la altura y avisar cuando el cohete llega arriba.
- Meta interna: unos 1 a 1,5 km. No es un requisito de reglamento.
- Empezamos por un barómetro: mide la altura, que es lo que marca el apogeo.
- El acelerómetro se lee. En este primer paso no reemplaza al altímetro.

Detalle: [propuestas de apogeo](../iteraciones/base-modular/propuestas-apogeo.md).

---

## Sensores para mirar en la mesa

![Módulo breakout BMP390 (~10 a 12 USD)](img/bmp390.jpg)
![Módulo breakout BMP388 (~9 a 10 USD)](img/bmp388.jpg)
![Módulo breakout MS5611 (~4 a 15 USD)](img/ms5611.png)

- **BMP390 y BMP388:** poco ruido. Para ensayar en la mesa, usar el módulo armado y taparlo de la luz fuerte.
- **MS5611:** muy usado. Hay que corregir la lectura con la temperatura, y comprar un módulo trazable.
- Stock y precio local: `Por confirmar`. Son candidatos, no una elección.

---

## Si no hay stock

![Placa Infineon DPS368 Pressure Shield2Go (~12 a 15 USD)](img/dps368.png)
![Módulo breakout BMP280 (~1,5 a 6 USD)](img/bmp280.jpg)

- **DPS368:** alternativa moderna, si no aparecen BMP388, BMP390 o MS5611.
- **BMP280:** más ruidoso, y Bosch ya no lo recomienda para diseños nuevos.
- El BMP280 sirve solo para probar en la mesa, si no queda otra opción.
- Stock local de todos estos módulos: `Por confirmar`. (Precios orientativos internacionales).

---

## Qué no usar para el apogeo

![Módulo breakout BMP180 (~0,5 a 6 USD), descartado](img/bmp180.jpg)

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

## Qué proponemos decidir

- Primer método: mirar si la altura dejó de subir.
- Comparar en la mesa un BMP390 o BMP388, y un MS5611 de origen trazable.
- Si no hay stock: DPS368. BMP280 solo para la mesa.
- Pedir a Estructura los agujeros y las medidas. Pedir a Recuperación cómo quiere el aviso de disparo.
- Nada queda vigente hasta que el equipo lo confirme.

Fotos: Adafruit Industries, CC BY-SA 3.0; Boardoza, CC BY-SA 4.0; Infineon Technologies AG, MIT. [Créditos](img/CREDITOS.md).
