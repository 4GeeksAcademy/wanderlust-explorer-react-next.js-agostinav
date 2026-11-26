# Contexto del proyecto Wanderlust Explorer

## Conocimientos del proyecto
Wanderlust Labs necesita un MVP de explorador de experiencias de viaje construido con React y Next.js. La aplicación permite explorar, buscar, filtrar y guardar experiencias únicas alrededor del mundo.

## Objetivo académico
Desarrollar una aplicación multipágina responsive que cumpla estrictamente los requisitos de 4Geeks Academy: App Router, TypeScript, Tailwind CSS, búsqueda por URL, dataset local, filtros combinables, favoritos compartidos y perfil simulado.

## Stack aprobado
- Next.js 16.4.6 con App Router
- React 19.3.0
- TypeScript con comprobación estricta
- Tailwind CSS 4.3.3
- ESLint 9
- Navegación mediante herramientas nativas de Next.js

## Consigna original
### Home
- `/` debe mostrar una sección hero.
- Debe incluir un botón que navegue a `/experiences`.

### Explorador
- `/experiences` debe mostrar exactamente 100 experiencias en tarjetas.
- Debe incluir búsqueda por título, filtro de categoría y filtro de destino.
- Los filtros deben funcionar independientemente y combinados.
- La búsqueda y los filtros deben reflejarse en `search`, `category` y `destination`.
- Las URLs prerrellenan controles y resultados al cargar directamente.
- Si no hay coincidencias, mostrar exactamente `No se encontraron resultados`.
- Cada tarjeta debe enlazar al detalle y permitir toggle de favorito.

### Detalle
- `/experiences/[id]` lee el ID de la URL.
- Busca la experiencia correspondiente en el dataset local.
- Debe mostrar toda su información y gestionar IDs inexistentes.

### Favoritos
- `/favorites` muestra únicamente experiencias marcadas como favoritas.
- Utiliza el estado compartido sin persistencia.

### Perfil
- `/profile` muestra un perfil simulado y el número de favoritos.
- El contador debe actualizarse durante la navegación.

## Dataset
Ubicación obligatoria: `src/data/experiences.ts`.

Interface mínima:
- `id`: identificador único.
- `title`: título.
- `description`: descripción.
- `category`: categoría.
- `destination`: ciudad y país.
- `price`: precio.
- `rating`: valoración.
- `imageUrl`: URL o ruta placeholder.

Las únicas categorías admitidas son `Adventure`, `Culture`, `Food`, `Wellness` y `Nature`. Deben existir datos variados y una experiencia compatible con `vela`, `Adventure` y `Croatia`.

## Búsqueda y URL
- Utilizar `new RegExp(term, 'i')` sobre el título.
- Escapar caracteres especiales introducidos por el usuario.
- Permitir coincidencias parciales y sin distinguir mayúsculas/minúsculas.
- Utilizar `useSearchParams` y `usePathname`.
- Mantener parámetros activos sin recargar ni crear bucles.
- Las categorías de URL deben aceptar minúsculas y normalizarse contra el dataset.

## Estado compartido
- Usar un único `useState` de IDs favoritos en el nivel superior compartido.
- Pasar IDs y funciones mediante props.
- Mantener el estado mientras se navega entre rutas cliente.
- No usar Redux, Zustand, localStorage, backend, bases de datos ni APIs externas.
- No se exige persistencia tras una recarga completa.

## Componentes obligatorios
- `ExperienceCard`
- `SearchBar`
- `FilterBar`
- `Navbar`

Además se requiere al menos un custom hook significativo y `useEffect` con dependencias correctas.

## Diseño
Dirección editorial premium con:
- Verde bosque: `#183B35`
- Arena: `#F6F3EB`
- Terracota: `#C58B68`
- Blanco: `#FFFFFF`
- Carbón: `#202C29`

Referencias:
1. Airbnb Experiences: https://www.airbnb.com/
2. GetYourGuide: https://www.getyourguide.com/
3. Welcome Beyond: https://www.welcomebeyond.com/

## Restricciones
- No inicializar otro proyecto ni crear repositorios o ramas.
- Trabajar en la rama `main` sin commits ni push durante esta ejecución.
- No instalar dependencias nuevas.
- No modificar `AGENTS.md` ni archivos ajenos al ejercicio.
- Mantener documentación en español.
- No crear backend, autenticación, pagos, reservas ni persistencia.
- Conservar `src/data/experiences.ts` como ubicación obligatoria.

## Aclaraciones del profesor
- Este ejercicio es similar a una clonación de Airbnb con React y Next.js.
- Cambian principalmente el dataset, los parámetros de URL y el uso de regex.
- El dataset debe generarse mediante IA como exactamente 100 objetos.
- Regex permite comprobar texto o grupos de caracteres; `^` y `$` representan inicio y final.
- Regex101 es una referencia opcional de comprobación.
- La Navbar es compartida, está en el layout y usa `usePathname` para enlaces activos.
- La demo de localStorage no debe implementarse.

## 36 puntos de implementación y evaluación
### Setup y dataset
1. Inicializar create-next-app con TypeScript, Tailwind y App Router.
2. Generar exactamente 100 experiencias locales.
3. Definir y utilizar consistentemente `Experience`.
4. Documentar referencias en la sección exacta `## Design References`.

### Páginas y rutas
5. Crear Home con hero y navegación a experiencias.
6. Crear explorador con las 100 tarjetas.
7. Crear detalle leyendo `[id]` y mostrando el registro.
8. Crear favoritos exclusivamente con favoritos guardados.
9. Crear perfil simulado con contador compartido.

### Búsqueda y filtros
10. Añadir búsqueda por título.
11. Usar regex case-insensitive.
12. Añadir las cinco categorías.
13. Añadir filtro por ciudad o país.
14. Guardar filtros y búsqueda en query parameters con hooks requeridos.
15. Prerrellenar inputs desde parámetros existentes.

### Favoritos
16. Añadir corazón toggle en cada tarjeta.
17. Mantener IDs en un `useState` compartido y pasar props.
18. Mostrar estado activo visualmente.

### Componentes y hooks
19. Crear los cuatro componentes reutilizables obligatorios.
20. Usar `useEffect` con dependencias correctas.
21. Crear un custom hook de filtrado significativo.

### UI
22. Diseño responsive móvil y escritorio.
23. Mostrar el mensaje exacto de ausencia de resultados.
24. Navbar compartida y activa con `usePathname`.

### Criterios adicionales
25. Al menos cinco rutas distintas con navegación cliente.
26. Búsqueda por título mediante coincidencia regex.
27. Filtros independientes y combinados.
28. Filtros reflejados en query parameters.
29. Carga directa con parámetros y inputs prerrellenos.
30. `useEffect` correcto sin bucles ni dependencias faltantes.
31. `useState` compartido y props correctas.
32. Custom hook que encapsula lógica significativa.
33. Componentes divididos sin concentración de toda la app.
34. Tipos consistentes.
35. Responsive y coherente visualmente.
36. Referencias documentadas en README.

## Validación final acordada
Ejecutar una única auditoría al finalizar:
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- Comprobaciones funcionales de las cinco rutas y favoritos.
- Comprobación funcional y visual responsive.
- Evidencia de exactamente 100 experiencias, IDs únicos y categorías válidas.
