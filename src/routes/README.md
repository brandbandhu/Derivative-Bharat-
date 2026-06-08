# Routes

This app uses a small client-side router in `src/App.tsx`.

## Current URLs

| File               | URL             |
| ------------------ | --------------- |
| `index.tsx`        | `/`             |
| `about.tsx`        | `/about`        |
| `destinations.tsx` | `/destinations` |
| `group-tours.tsx`  | `/group-tours`  |
| `packages.tsx`     | `/packages`     |
| `gallery.tsx`      | `/gallery`      |
| `contact.tsx`      | `/contact`      |

Add a new page by exporting a component from this folder and registering it in
the `routes` map in `src/App.tsx`.
