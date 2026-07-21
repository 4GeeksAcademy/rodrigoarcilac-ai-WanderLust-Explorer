# Wanderlust Experience Explorer

MVP construido con Next.js App Router, TypeScript y Tailwind CSS para descubrir experiencias de viaje, filtrarlas con estado en URL y guardarlas en favoritos.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Lucide React
- Estado local con React Context + hooks personalizados

## Funcionalidades

- Paginas: `/`, `/experiences`, `/experiences/[id]`, `/favorites`, `/profile`.
- Dataset local tipado con 100 experiencias.
- Filtros sincronizados con query params (`search`, `category`, `destination`).
- Busqueda por titulo mediante expresion regular case-insensitive.
- Favoritos compartidos entre vistas con contador en navbar y perfil.
- Vista de detalle con actualizacion de titulo del documento via `useEffect`.
- Interfaz responsive para mobile, tablet y desktop.

## Ejecutar en local

```bash
npm install
npm run dev
```

Aplicacion disponible en `http://localhost:3000`.

## Verificacion de calidad

```bash
npm run lint
npm run build
```

## Design References

1. Airbnb Experiences: composicion de tarjetas, jerarquia visual y badges sobre imagen.
2. GetYourGuide / Klook: barra de filtros clara con refinamiento dinamico por URL.
3. Tripadvisor / Viator: tipografia limpia y enfasis en contexto de destino.
