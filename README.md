# Tabi · Japón 2027

Web app personal para el viaje a Japón del 16 al 31 de mayo de 2027 (Setouchi, Fukuoka, Nagasaki, Okinawa).

## Cómo abrirla en local

**Opción fácil:** doble clic en `index.html`. Se abre en el navegador.

**Opción servidor local** (recomendada si algo no carga), desde esta carpeta en Terminal:

```
python3 -m http.server 8000
```

y abrir http://localhost:8000

Hace falta internet para el mapa (OpenStreetMap), las fotos (Wikipedia) y las fuentes. Todo lo demás funciona sin conexión.

## Secciones

- **Resumen:** cuenta atrás, ruta con noches por base, calendario de mayo (toca un día para abrirlo), reservas pendientes.
- **Día a día:** horario de cada día con trayectos, fotos, mapa, clima típico, plan si llueve y notas.
- **Transporte:** todos los trayectos con tarifas aproximadas y calculadora del JR Pass.
- **Lugares y mapa:** todos los lugares en un mapa, con filtros por zona y tipo.
- **Esenciales:** presupuesto en yenes (con conversión a euros), reservas, maleta, frases, clima y emergencias.

Lo que marcas (reservas, maleta, gastos, notas) se guarda en el navegador (localStorage), no en un servidor.

## Cómo cambiar el plan

Todo el contenido está en `js/data.js`: días, lugares, trayectos, reservas, presupuesto, maleta y frases.
Para la foto de un lugar, pon en `wiki` el título del artículo en Wikipedia en inglés; si no hay, prueba con el nombre en japonés (`jp`).

## Archivos

- `index.html`: estructura
- `css/styles.css`: estilos
- `js/data.js`: datos del viaje
- `js/app.js`: lógica de la app
- `vendor/leaflet/`: librería del mapa (Leaflet 1.9.4, licencia BSD-2)
