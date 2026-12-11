# Bitácora · PrymeOperator

Registro de lo hecho en este repositorio (lo más nuevo arriba). Qué hace el plugin: [`README.md`](README.md).

## Estado
- Versión **0.2.3**. Instalador en `instaladores/prymeoperator-0.2.3.zip` (la 0.2.2 queda en `instaladores/old/`).
- Pruebas: `php tests/run.php` (56 pruebas) y `composer lint`.

## Historial

### 2026-12-11 · 0.2.3 · Sin hueco doble junto a las carpetas de Wakoo
- Qué: `assets/list-layout.js`. Al pasar la barra de carpetas a su columna, se mide dónde empieza de verdad el listado. Si el plugin de la barra ya lo aparta (Wakoo le pone `margin-left: 268px` a `.wrap`), ese desplazamiento se resta del `padding-left` propio. Se recalcula al plegar o desplegar la barra y al cambiar el tamaño de la ventana. Además, la columna empieza donde empieza el listado (antes, a 10 px fijos): así la barra ya no tapa «Opciones de pantalla» cuando se abre.
- Por qué: en Páginas, con las carpetas de Wakoo, quedaba un hueco vacío de unos 270 px entre la barra y la tabla. PrymeOperator apartaba el listado y Wakoo también, así que el desplazamiento era el doble (536 px en vez de 268).
- Probado en un WordPress 7.1.3 de prueba (SQLite) con el módulo de carpetas de Wakoo, a 1440, 1100 y 700 px de ancho, en Páginas, Entradas y Medios (lista y cuadrícula):
  - antes: 288 px entre la barra y la tabla; ahora 22 px;
  - con una barra flotante que no aparta nada (el caso de la 0.2.2) todo queda igual que antes;
  - la tabla llega al borde derecho;
  - la barra sigue visible al bajar hasta el final de la lista;
  - plegar y desplegar la barra no rompe nada;
  - «Opciones de pantalla» abre bien y la consola queda limpia;
  - 56 pruebas y `php -l` en verde.

### 2026-12-06 · Instalador publicado y bitácora
- Se crea `instaladores/` con el zip de la 0.2.2 hecho desde el código de `main`, después de pasar las 56 pruebas y `php -l`. Probado: se instala y se activa en un WordPress 7.1 de prueba sin errores.
- Se crea esta bitácora. Sin cambios en el código.

### 2026-11-01 · 0.2.2
- Arregla la barra de carpetas en Páginas y Entradas: sin hueco y acompaña al scroll.

### 2026-10-29 · Gestor de archivos completo
- Gestor de archivos completo, papelera, versiones, editor seguro, ajustes y traducción al español.

### 2026-10-29 · Fase 1
- Núcleo seguro, explorador del servidor y registro de auditoría.
