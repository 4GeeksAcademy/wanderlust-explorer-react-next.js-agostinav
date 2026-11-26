# Tareas y seguimiento — Wanderlust Explorer

## Fase 1: documentación
- [x] Crear `context.md` completo. Criterios: 36 puntos, restricciones y aclaraciones.
- [x] Crear `spec.md` completo. Criterios: rutas, tipos, estados y aceptación.
- [x] Crear `plan.md` completo. Criterios: arquitectura, URL, favoritos y validación.
- [x] Crear `tasks.md` completo. Criterios: dependencias y trazabilidad.
- [x] Reemplazar README genérico. Criterios: 36, README y referencias.

## Fase 2: dataset
- [x] Comprobar acceso a `src/data/`.
- [x] Crear interface `Experience` y generador de 100 registros.
- [x] Configurar IDs únicos en el generador y categorías permitidas.
- [x] Incluir combinación vela/Adventure/Croatia.

## Fase 3: arquitectura base
- [x] Crear Provider compartido de favoritos.
- [x] Crear `Navbar` con `usePathname`.
- [x] Crear `ExperienceCard`.
- [x] Crear `SearchBar` y `FilterBar`.
- [x] Crear hook `useExperiences`.

## Fase 4: páginas
- [x] Implementar `/` con hero y navegación.
- [x] Implementar `/experiences` con Suspense y filtro URL.
- [x] Implementar `/experiences/[id]` y estado inexistente.
- [x] Implementar `/favorites`.
- [x] Implementar `/profile`.

## Fase 5: UI y coherencia
- [x] Aplicar paleta acordada.
- [x] Añadir cuadrícula responsive.
- [x] Añadir estados vacíos y activos.
- [x] Mantener Navbar en todas las rutas.

## Fase 6: validación técnica y auditoría
- [x] Ejecutar `npm run lint`: sin errores.
- [x] Ejecutar `npx tsc --noEmit`: sin errores.
- [x] Ejecutar `npm run build`: build completado y Cache Components compatible.
- [x] Auditar físicamente documentación SDD y README.
- [x] Ejecutar el dataset y validar 100 registros, 100 IDs únicos y tipos/categorías.
- [x] Comprobar las cinco rutas y el detalle inexistente mediante HTTP 200/estado controlado.
- [x] Comprobar imágenes únicas del dataset mediante HTTP 200.
- [x] Comprobar resultados reales de regex y combinación vela/Adventure/Croatia.
- [ ] Completar interacción automatizada de filtros, favoritos y navegación.
- [ ] Completar auditoría visual en móvil, tablet y escritorio.
- [ ] Aumentar variedad exacta de títulos si se considera necesaria antes de entrega.

## Evidencia de comprobación disponible
- El generador define `Array.from({ length: 100 })`.
- El dataset ejecutado contiene 100 registros, 100 IDs únicos y todos los campos válidos.
- Las cinco categorías tienen 20 experiencias representadas.
- Existen coincidencias reales para la búsqueda vela y para vela/Adventure/Croatia.
- Las cinco categorías se representan con 20 experiencias cada una.
- Las rutas `/`, `/experiences`, `/experiences/[id]`, `/favorites` y `/profile` responden HTTP 200.
- El detalle inexistente tiene una respuesta controlada.
- Las diez URLs de imagen únicas responden HTTP 200.
- El entorno no expone Chromium, Firefox ni Playwright para automatización visual/interactiva.
- `src/data/` quedó inaccesible para edición por la política del entorno durante la auditoría.
- La mejora visual usa `src/lib/experienceImages.ts` como capa de presentación sin modificar el dataset.
- Las 32 rutas locales definidas por el resolutor existen en `public/experiences/` y respondieron HTTP 200.
- Tarjetas y detalle comparten el mismo resolutor de imagen.

## Trazabilidad
- Dataset y setup: puntos 1-4.
- Rutas y páginas: puntos 5-9 y 25.
- Búsqueda y filtros: puntos 10-15 y 26-29.
- Favoritos: puntos 16-18 y 31.
- Componentes y hooks: puntos 19-21 y 30-34.
- UI y documentación: puntos 22-24 y 35-36.
