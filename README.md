# Call Agent

Front-end for an AI calling agent platform, built with Angular 20 and Tailwind CSS 4.

Screens: Login, Dashboard, AI Agent list, Agent details, and a 6-step Create Agent flow
(basic setup → behavior → voice → knowledge base → call flow → test & deploy).

## Getting started

```bash
npm install
npm start
```

Open http://localhost:4200. Any valid email with a password of 6+ characters will log you in.

Production build: `npm run build` (output goes to `dist/call-agent`).

## Folder structure

```
src/app
├── core
│   ├── guards        auth / guest route guards
│   ├── models        shared interfaces
│   └── services      auth, dashboard, agents, create-agent draft, toast
├── components        reusable UI (cards, charts, modal, stepper, flow canvas, ...)
├── layouts           main layout (sidebar + header) for logged-in pages
└── pages
    ├── login
    ├── dashboard
    └── agents
        ├── agent-list
        ├── agent-detail
        └── create
            └── steps   one component per step
```

## Routes

| Route | Page |
| --- | --- |
| `/login` | Login |
| `/dashboard` | Dashboard |
| `/agents` | Agent list |
| `/agents/:id` | Agent details |
| `/agents/create/basic` ... `/agents/create/test` | Create agent steps |

All routes except `/login` need a logged-in user. Pages are lazy loaded.

## Notes

- No backend yet. Data comes from the services in `core/services`, so wiring up an API later only means changing those.
- The create-agent form is kept in `AgentDraftService`, which lets the user go back and forth between steps without losing anything. You can't skip ahead to a step you haven't reached.
- Charts and the call-flow canvas are plain SVG/HTML, so there's no chart library.
- Voice preview uses the browser's speech synthesis.
- Uploading a CSV on the Test & Deploy step reads the row and column count from the file.
- Fonts are installed from npm (`@fontsource`), so the app works offline.
