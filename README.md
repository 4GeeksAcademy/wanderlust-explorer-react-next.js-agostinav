# Wanderlust Explorer

Wanderlust Explorer es un MVP de travel-tech para descubrir, buscar y guardar experiencias únicas alrededor del mundo. Permite combinar búsqueda y filtros, compartir resultados mediante la URL y gestionar favoritos durante la navegación entre páginas.

## Objetivos

- Construir una interfaz editorial responsive con Next.js y React.
- Explorar exactamente 100 experiencias locales.
- Sincronizar búsqueda y filtros con query parameters.
- Compartir un estado sencillo de favoritos entre rutas.
- Aplicar una arquitectura clara basada en componentes y hooks.

## Funcionalidades principales

- Hero de bienvenida y navegación hacia el explorador.
- Cuadrícula de experiencias con imágenes, categoría, destino y valoración.
- Búsqueda por título con regex case-insensitive y coincidencia parcial.
- Filtros combinables por las cinco categorías y por destino.
- Estado compartible mediante `search`, `category` y `destination`.
- Página de detalle por ID.
- Corazones para agregar y quitar favoritos.
- Página de favoritos y perfil con contador actualizado.
- Navbar compartida con enlace activo.

## Tecnologías

- Next.js 16 con App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Estructura del proyecto

```text
src/
├── app/
│   ├── experiences/
│   │   └── [id]/page.tsx
│   ├── favorites/page.tsx
│   ├── profile/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── data/
│   └── experiences.ts
└── hooks/
specs/wanderlust/
context.md
```

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000` en el navegador.

Validaciones disponibles:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Rutas

- `/`: página de inicio y hero.
- `/experiences`: explorador con búsqueda y filtros compartibles.
- `/experiences/[id]`: detalle de una experiencia.
- `/favorites`: experiencias marcadas como favoritas.
- `/profile`: perfil simulado y resumen de favoritos.

Ejemplo de URL prefiltrada:

```text
/experiences?search=vela&category=adventure&destination=Croatia
```

## Design References

1. [Airbnb Experiences](https://www.airbnb.com/) — aporta la inspiración para tarjetas fotográficas, distribución visual y experiencia de favoritos.
2. [GetYourGuide](https://www.getyourguide.com/) — aporta la referencia para búsqueda, filtros, exploración y jerarquía de información en detalle.
3. [Welcome Beyond](https://www.welcomebeyond.com/) — aporta una estética editorial premium, tipográfica y de viajes de mayor cuidado visual.

La dirección final combina fotografía protagonista, una interfaz limpia y una paleta premium basada en verde bosque, arena, terracota y carbón.

## Imágenes de experiencias

Las fotografías se resuelven desde la capa de presentación sin modificar el dataset obligatorio. Los activos locales se encuentran en `public/experiences/` y se seleccionan según categoría, actividad y destino. Tarjetas y páginas de detalle utilizan el mismo resolutor para mantener una imagen coherente en ambas vistas. Las fotografías proceden de Unsplash y se sirven localmente en formato JPEG.
