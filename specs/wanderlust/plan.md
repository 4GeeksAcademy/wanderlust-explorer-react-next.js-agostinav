# Plan técnico aprobado — Wanderlust Explorer

## Arquitectura
La aplicación usa el App Router de Next.js. El layout raíz contiene fuentes, Navbar y Provider compartido de favoritos. Las páginas renderizan componentes especializados y el dataset local sin APIs externas.

## Archivos previstos
- `context.md`
- `specs/wanderlust/spec.md`
- `specs/wanderlust/plan.md`
- `specs/wanderlust/tasks.md`
- `src/data/experiences.ts`
- `src/hooks/useExperiences.ts`
- `src/components/Navbar.tsx`
- `src/components/SearchBar.tsx`
- `src/components/FilterBar.tsx`
- `src/components/ExperienceCard.tsx`
- `src/components/FavoritesProvider.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/experiences/page.tsx`
- `src/app/experiences/[id]/page.tsx`
- `src/app/favorites/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/globals.css`
- `README.md`

## Favoritos
Se implementará un componente cliente `FavoritesProvider` montado una vez en el layout. Internamente usa `useState<string[]>` y expone `favoriteIds` y `toggleFavorite` mediante props a páginas y componentes. Esta solución mantiene el estado durante navegación cliente sin stores externos ni localStorage.

## Filtros y URL
Un componente cliente dentro de Suspense leerá `useSearchParams` y `usePathname`. `useExperiences` derivará los resultados desde parámetros y dataset. Los controles escribirán cambios con `router.replace` conservando otros parámetros. Los parámetros vacíos se eliminarán.

La regex se construirá después de escapar metacaracteres con `/[.*+?^${}()|[\]\\]/g`. La búsqueda normaliza con regex `i` y coincide parcialmente con el título.

## Cache Components
Con `cacheComponents: true`, toda lectura dinámica de search params se aislará en componente cliente envuelto con `<Suspense>`. Las rutas sin lectura dinámica pueden seguir prerenderizadas. Los parámetros dinámicos del detalle se resolverán con la API asíncrona confirmada por tipos del proyecto.

## Estrategia visual
Se reemplazarán los estilos base por una paleta consistente. Se usarán fotografías reales desde URLs sin APIs o imágenes locales públicas. Si se usan imágenes remotas, se configurará solo el host necesario o se utilizará `img` con la documentación adecuada. La cuadrícula será 1 columna móvil, 2 tablet y 3-4 escritorio.

## Dataset
El dataset se crea manualmente mediante generación estructurada en un solo fichero. Se verificará cantidad, unicidad, categorías y campo mínimo. Cada registro tendrá imagen placeholder accesible. Se incluirán múltiples ciudades y países, además de al menos una experiencia de vela en Croatia.

## Fases
1. Documentación completa.
2. Dataset y validación local básica.
3. Layout, Provider, Navbar y componentes.
4. Rutas y filtros sincronizados.
5. Favoritos, perfil y diseño.
6. Auditoría técnica final.

## Validación técnica
Al finalizar se ejecutarán únicamente los tres comandos solicitados:
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

## Auditoría funcional reservada
La auditoría visual y funcional completa de los 36 puntos se ejecutará en una fase posterior. Esta implementación podrá reportar implementado versus probado sin afirmar evidencia visual aún no obtenida.
