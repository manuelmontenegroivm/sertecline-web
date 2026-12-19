---
name: SERTECLINE
description: Línea blanca a domicilio en Santiago
colors:
  primary: '#4C9E5D'
  action: '#3B804B'
  ink: '#101311'
  paper: '#EEF1EF'
  enamel: '#FFFFFF'
  stage: '#0B0D0C'
typography:
  display:
    fontFamily: Archivo
    fontWeight: 800
    letterSpacing: '-0.022em'
  body:
    fontFamily: Archivo
---

# Design System: SERTECLINE

## Overview

El logotipo marca el ancho de los titulares. El esmalte blanco, el acero y el grafito de los equipos organizan la página. Una llama real abre el recorrido. Las fotos del técnico permiten examinar las piezas.

## Colors

Reservar el verde de marca para superficies y señales grandes. En claro, los enlaces usan #2E6B43. WhatsApp lleva icono blanco sobre verde de acción y cambia a #347343 al pasar el puntero.

## Typography

Archivo variable local. Titulares al 125 % de ancho y texto de lectura al 100 %. Conservar palabras completas y títulos equilibrados.

## Layout

Usar la retícula fluida de `.page`, con máximo de 112 rem. Respetar los formatos originales en el archivo. Cuando se muestre un detalle, identificar la pieza y distinguirlo de un caso.

## Elevation & Depth

El grafito enmarca las llamas y el vidrio. Reservar las sombras para controles que se puedan manipular.

## Shapes

Fotografía de archivo con radio de 1 rem. Los mandos circulares remiten a piezas físicas.

## Components

Conservar ButtonLink, TechIcon, los comparadores y el mapa. Un marcador señala un punto comprobable. El contenido permanece disponible sin movimiento.

## Do's and Don'ts

Mantener el logo intacto y los colores de los fabricantes. Evitar repeticiones de rótulos, adornos que parezcan estados de actividad y transiciones que oculten la lectura. Los valores de implementación viven en `src/styles/tokens.css` y `brand.css`.
