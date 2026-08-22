# Architecture

CE Portal is organised **by domain first, by layer second**. The top-level
question is always *"what part of the business is this?"* — never *"what kind
of Angular file is this?"*

```
src/app/
├── app.component.ts|html|scss      # shell / composition root
├── app.config.ts                   # providers
├── app.routes.ts                   # mounts domains at paths — no screens listed
│
├── core/                           # app-wide singletons, instantiated once
│   ├── data-access/                #   ApiService, interceptors
│   └── layout/                     #   MainNavComponent — app chrome
│
├── shared/                         # reusable, domain-agnostic
│   ├── ui/                         #   StatCardComponent
│   └── util/                       #   generic helpers
│
└── domains/
    ├── auth/
    │   ├── auth.routes.ts          # the domain's own route table
    │   ├── feature/                #   login/ — routed, smart
    │   ├── ui/                     #   auth-error-banner/ — dumb
    │   ├── data-access/            #   auth.service.ts, auth.model.ts
    │   └── util/                   #   credentials.util.ts
    ├── questionnaire/
    │   ├── questionnaire.routes.ts
    │   ├── feature/                #   questionnaire-list/
    │   ├── ui/                     #   question-card/, question-status-badge/
    │   ├── data-access/            #   questionnaire.service.ts, question.model.ts,
    │   │                           #   questionnaire.mock.ts
    │   └── util/                   #   question-filter.util.ts, question-type.util.ts
    └── home/
        ├── home.routes.ts
        └── feature/home/
```

## The four layers

| Layer | Contains | May inject services? | Knows about routing? |
|---|---|---|---|
| `feature` | Routed, stateful ("smart") components | ✅ | ✅ |
| `ui` | Presentational ("dumb") components — inputs in, outputs out | ❌ | ❌ |
| `data-access` | Services, signal stores, models, HTTP | ✅ | ❌ |
| `util` | Pure functions and constants. No Angular. | ❌ | ❌ |

**`feature`** is the only layer that injects services and navigates. It wires
`data-access` state into `ui` components and decides what user intent *means*.

**`ui`** is dumb by contract. `QuestionCardComponent` emits `remove` — it does
not know that removal calls a service. This is what makes those components
reusable and testable without a TestBed.

**`data-access`** owns state. Components never keep their own copy of domain
data; they read the service's signals. Swapping the questionnaire stub for a
real API is a change to `questionnaire.service.ts` and nothing else.

**`util`** is the bottom of the stack: pure, framework-free, instantly
testable. `question-filter.util.spec.ts` and `credentials.util.spec.ts` need no
fixture, no DI and no browser.

## Dependency rules

Dependencies point **down** the layer stack and **never** sideways between
domains:

```
feature ──→ ui ──→ util
   │        │       ▲
   └────────┴──→ data-access ──┘
```

1. **`util` imports nothing from the layers above it.** Where a util needs a
   domain model it uses a *type-only* import (`import type { Question } …`),
   which TypeScript erases at compile time — so no runtime dependency is
   created and the graph stays acyclic.
2. **`ui` never injects a service.** If a component needs data, its parent
   `feature` passes it in.
3. **No domain imports another domain.** If `questionnaire` needs the current
   user, that goes through `core` or `shared` — or the two domains get a shared
   parent concept. Cross-domain imports are how a modular app quietly turns
   back into a ball of mud.
4. **`shared` and `core` never import from `domains/`.** The dependency only
   runs the other way.
5. **`core` is for what is genuinely global** — instantiated once, used
   everywhere. A service used by one domain belongs to that domain, however
   "infrastructural" it feels.

## Import conventions

Path aliases are declared in `tsconfig.json`, so imports name the layer they
cross into rather than counting `../`:

```ts
import { AuthService }     from '@auth/data-access';
import { StatCardComponent } from '@shared/ui';
import { filterQuestions } from '@questionnaire/util';
```

| Alias | Resolves to |
|---|---|
| `@core/*` | `src/app/core/*` |
| `@shared/*` | `src/app/shared/*` |
| `@auth/*` | `src/app/domains/auth/*` |
| `@questionnaire/*` | `src/app/domains/questionnaire/*` |
| `@home/*` | `src/app/domains/home/*` |

Each layer exposes a barrel (`index.ts`) which is its **public surface**.
Import from `@auth/data-access`, not from
`@auth/data-access/auth.service`. Anything not re-exported from the barrel —
like `questionnaire.mock.ts` — is deliberately private to that layer.

The one exception is **lazy-loaded route targets**, which import the component
file directly so the router still emits one chunk per screen:

```ts
loadComponent: () => import('./feature/login/login.component').then(m => m.LoginComponent)
```

## Routing

`app.routes.ts` mounts domains; it never lists individual screens:

```ts
{ path: 'questionnaire',
  loadChildren: () => import('@questionnaire/questionnaire.routes')
    .then(m => m.QUESTIONNAIRE_ROUTES) }
```

Each domain owns its route table, so adding a screen is a change *inside* that
domain and nowhere else. The build confirms the split — `ng build` emits
`auth-routes`, `questionnaire-routes` and `home-routes` as separate chunks.

## Adding a new domain

```
src/app/domains/<name>/
├── <name>.routes.ts     # export const <NAME>_ROUTES: Routes
├── feature/             # at least one routed component
├── ui/                  # add when a template needs splitting
├── data-access/         # add when there is state or a model
└── util/                # add when there is logic worth testing alone
```

Then add the alias to `tsconfig.json` and mount it in `app.routes.ts`. Create
layers when you need them — an empty `ui/` folder earns nothing.

## Enforcement

The rules above are currently enforced by review. To make them mechanical, add
ESLint with `@nx/enforce-module-boundaries` (or
`eslint-plugin-boundaries`), tagging each folder by `type:feature`,
`type:ui`, `type:data-access`, `type:util` and by domain. That turns rule 1–5
violations into build errors instead of review comments.
