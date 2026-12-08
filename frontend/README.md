# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## Task 2 – API Consumption and Lazy Loading

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/v1/parcels/my | Fetch customer parcels |
| POST | /api/v1/parcels | Book a new parcel |
| PATCH | /api/v1/parcels/:id/cancel | Cancel a parcel |

### React Features

- API integration using Fetch.
- JWT authentication.
- Loading and error handling.
- Client-side status filtering.
- Parcel cancellation without full re-fetch.
- Lazy loading using React.lazy().
- Suspense fallback.
- Role-based Agent Panel protection.

### Lazy Loading Performance

| Build | Main JS Bundle Size |
|---|---|
| Before lazy loading | Add measured size |
| After lazy loading | Add measured size |

### Performance Evidence

1. Screenshot_AgentPanel_Build.png
2. Screenshot_AgentPanel_Network.png
