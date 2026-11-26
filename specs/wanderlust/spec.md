# Especificación funcional y técnica — Wanderlust Explorer

## Alcance
Aplicación Next.js con App Router para explorar 100 experiencias locales, filtrar y compartir resultados, consultar detalles y gestionar favoritos simulados.

## Tipos
```ts
export type ExperienceCategory = "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
}
```

## Rutas y aceptación
### `/`
- Muestra navbar y hero.
- Contiene navegación cliente a `/experiences`.

### `/experiences`
- Muestra las 100 tarjetas en carga sin parámetros.
- `SearchBar` filtra por coincidencia parcial y sin mayúsculas.
- `FilterBar` permite las cinco categorías y destinos disponibles.
- Los tres parámetros son `search`, `category` y `destination`.
- Los cambios no recargan toda la página.
- Una URL directa filtra y prerrellena desde el primer render.
- Categoría `adventure` funciona como `Adventure`.
- No existen coincidencias: texto exacto `No se encontraron resultados`.

### `/experiences/[id]`
- Obtiene el ID dinámico y encuentra el registro.
- Muestra título, descripción, categoría, destino, precio, rating e imagen.
- Un ID inexistente muestra un estado controlado de no encontrado.

### `/favorites`
- Muestra solo IDs contenidos en favoritos compartidos.
- Está vacío si no hay favoritos.
- Usa tarjetas coherentes con el explorador.

### `/profile`
- Muestra perfil simulado y nombre/avatar.
- Muestra el número actual de favoritos compartidos.

## Componentes
- `Navbar`: navegación compartida, `usePathname`, estado activo.
- `SearchBar`: entrada controlada y accesible.
- `FilterBar`: categorías y destinos, incluyendo opción vacía.
- `ExperienceCard`: imagen, datos, enlace y corazón toggle.
- `useExperiences`: hook con URL, regex segura, filtros y resultados.

## Requisitos de filtrado
1. Escape seguro de metacaracteres antes de crear la regex.
2. La expresión usa bandera `i` o normalización equivalente.
3. Coincidencia parcial dentro de `title`.
4. `category` filtra por categoría normalizada en minúsculas.
5. `destination` puede comparar ciudad o país dentro de la cadena completa.
6. Los filtros se combinan mediante AND.
7. Los parámetros vacíos se eliminan o se mantienen sin generar coincidencias falsas.

Ejemplo válido:
`/experiences?search=vela&category=adventure&destination=Croatia`

## Favoritos
- Un único `useState` gestiona `string[]`.
- El mismo Provider o estado de nivel superior rodea toda la navegación.
- `toggleFavorite(id)` agrega o elimina sin duplicados.
- Las tarjetas reflejan el estado activo visualmente.
- Favoritos y perfil derivan del mismo estado.
- No hay persistencia ni localStorage.

## Next.js y Suspense
- `cacheComponents: true` permanece activo.
- Los componentes que usan `useSearchParams` o leen parámetros dinámicos de URL se aíslan dentro de `<Suspense>`.
- Los enlaces usan navegación cliente de Next.js.
- Los parámetros dinámicos se tratan según la firma del App Router instalada.

## Diseño
- Responsive desde móvil hasta escritorio.
- Paleta: bosque `#183B35`, arena `#F6F3EB`, terracota `#C58B68`, blanco `#FFFFFF`, carbón `#202C29`.
- Fotografías protagonistas y tarjetas consistentes.
- Estados hover/foco/activo y contraste accesible.

## Criterios de aceptación de los 36 puntos
1. Setup vigente sin reinicialización: verificado por package/configuración.
2. Dataset con exactamente 100 registros.
3. Interface utilizada de punta a punta.
4. README contiene referencias obligatorias.
5. Home contiene hero y navegación.
6. Explorador muestra 100 tarjetas.
7. Detalle obtiene y muestra el objeto.
8. Favoritos muestra solo guardados.
9. Perfil muestra conteo actualizado.
10. Barra busca títulos.
11. Regex case-insensitive.
12. Dropdown/grupo con cinco categorías.
13. Destino por ciudad o país.
14. Tres parámetros sincronizados.
15. Inputs prerrellenos.
16. Corazón toggle.
17. Estado compartido por props.
18. Estado visual del favorito.
19. Cuatro componentes mínimos creados.
20. `useEffect` con dependencia correcta.
21. Hook de filtrado creado.
22. Diseño responsive.
23. Mensaje exacto de vacío.
24. Navbar compartida y activa.
25. Cinco rutas sin recarga completa.
26. Regex aplicada al título.
27. Filtros independientes y combinados.
28. URL refleja estado activo.
29. URL directa prerrellena resultados.
30. Sin bucles ni dependencias faltantes.
31. `useState` y props implementan favoritos.
32. Hook encapsula lógica significativa.
33. Responsabilidades separadas.
34. Tipos consistentes.
35. Coherencia responsive.
36. Diseño documentado en README.
