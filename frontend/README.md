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


# SwiftParcel – Task 5

## (a) In-Memory Caching

Implemented in-memory caching using NodeCache.

- Cache key: `hubs:all`
- TTL: 60 seconds
- First GET request: MISS (MongoDB)
- Subsequent GET request: HIT (Cache)
- PATCH hub request: Deletes cached data.
- Next GET request: MISS with updated hub data.

The API returns an `X-Cache` response header.

## (b) Response-Time Evidence

GET /api/v1/hubs

| Request | Cache Status | Response Time (ms) |
|---|---|---|
| 1 | MISS | [Enter actual time] |
| 2 | HIT | [Enter actual time] |
| 3 | HIT | [Enter actual time] |
| 4 | MISS | [Enter actual time] |
| 5 | HIT | [Enter actual time] |
| 6 | MISS | [Enter actual time] |

Average MISS response time: [Calculate actual average] ms

Average HIT response time: [Calculate actual average] ms

Interpretation:

Cached requests generally respond faster because data is retrieved
from memory instead of querying MongoDB.

## (c) Event-Driven Asynchronous Processing

Implemented a custom EventEmitter class in:

`backend/events/parcelEvents.js`

The event `parcel-booked` is emitted after successful parcel creation.

Event data:
- trackingId
- destinationCity
- customer email

The notification listener is implemented in:

`backend/listeners/notificationListener.js`

It simulates SMS notification processing using a 2-second delay.

Console logs:
- [NOTIFY] start
- [NOTIFY] done

The API returns HTTP 201 without waiting for the simulated
notification to finish.

## (d) Scaling Analysis

When three backend instances run behind a load balancer,
each instance maintains its own node-cache. Therefore, cached
data may become inconsistent between instances. Redis can replace
NodeCache because it provides shared distributed caching.

Similarly, an in-process EventEmitter only works inside one instance.
A message broker such as RabbitMQ can replace it for communication
between instances. This supports stateless service design because
instances do not depend on their own local memory for shared state
or background event processing.

### Scaling Analysis

When SwiftParcel runs three backend instances, NodeCache creates separate caches in each instance, which can cause inconsistent data. Redis should replace NodeCache to provide shared distributed caching.

The in-process EventEmitter works only within one backend instance. RabbitMQ can replace it to distribute events between instances. This supports stateless service design because instances do not depend on their own local memory for shared state or background processing.