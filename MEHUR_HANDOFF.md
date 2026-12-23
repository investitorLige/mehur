# Mehur handoff

Mehur is the Apache-2.0 successor to Chachkalica, a self-hosted workspace for annotation, datasets, training, and evaluation. The goal is a backend and repository overhaul followed by a completely new frontend. Data Machine should be an optional integration configured in Settings.

## Download the repositories

Run these commands from a regular terminal. Keep the repositories in sibling directories.

```bash
mkdir -p ~/mehur-work
cd ~/mehur-work
git clone --branch codex/local-workspace-backend https://github.com/investitorLige/mehur.git mehur
git clone https://github.com/investitorLige/chachkalica.git chachkalica
cd mehur
npm ci
```

Open `~/mehur-work/mehur` as the agent workspace. The legacy source is in `../chachkalica`. If you already have a Mehur checkout, run `git fetch origin` and switch to `codex/local-workspace-backend`, or create a local tracking branch for it.

### Install or verify the design tools

```bash
npx skills add emilkowalski/skills
codex mcp list
```

If `shadcn` is missing from the MCP list, register it and restart Codex.

```bash
codex mcp add shadcn -- npx -y shadcn@latest mcp
```

Magic UI’s Border Beam is committed at `components/ui/border-beam.tsx`. Skiper40 was tried during exploration and its file was absent from the pushed starter. Add it from the Mehur root if the redesign calls for it.

```bash
npx shadcn@latest add @skiper-ui/skiper40
```

## Prompt for the next agent

You’re taking over Mehur. I want a backend-first overhaul of the app and repository layout, followed by a completely new frontend. You have latitude to make architecture and design decisions. Inspect the code, implement verified vertical slices, and use the normal app entry points for testing.

### Start here

- [Mehur repository](https://github.com/investitorLige/mehur) and [draft PR #1](https://github.com/investitorLige/mehur/pull/1). Continue from `codex/local-workspace-backend` and fetch the latest branch before editing. The first verified backend commit was `fd9ff06e04c093b88d92dd1348bbc07bb09d89ac`.
- [Legacy Chachkalica repository](https://github.com/investitorLige/chachkalica), branch `main`. Use a sibling clone as the behavioral reference. The pushed Mehur starter contains a `chachkalica` Git link without a `.gitmodules` entry. Account for it during repository cleanup.
- The previous Codex session could read the local workspace but its sandbox blocked writes and most shell commands. The work was pushed through the GitHub connector and verified in a clean Node 22 Docker container. Check whether the new agent can use the local workspace normally.
- Mehur uses Next.js 16.5.1 App Router, React, TypeScript, Tailwind, and shadcn/ui. Read `AGENTS.md` and the relevant bundled guides under `node_modules/next/dist/docs/` before editing Next.js code.

### What is already implemented

- `GET /api/projects` lists projects. `POST /api/projects` accepts a name and slug, validates them, and returns `409` on duplicate slugs.
- `server/projects/` contains the file-backed catalog. Complete records are written under `.mehur/projects/`. `MEHUR_DATA_DIR` overrides the local directory. The default directory is Git-ignored.
- `GET /api/settings` reports local storage and Data Machine as optional and unconfigured. Connection setup, attachment, and migration are pending.
- The dev and production scripts bind to loopback. Shared access, authentication, and project permissions still need to be designed for the deployment model.
- Type checking, lint, and the production build passed. A production smoke test verified Settings, empty listing, project creation, duplicate rejection, and reading the saved record.
- The frontend is still the starter page. Border Beam is available. Emil Kowalski’s skills include `emil-design-eng` and `ask-emil`. The shadcn MCP can inspect registry items, and the shadcn CLI installs them.

### Backend work

1. Map the existing workflows and dependencies before reorganizing the code. Start with legacy `README.md`, `PRODUCT.md`, `chachkalica/docs/`, `chachkalica/console/urls.py`, and `chachkalica/console/api.py`. Use the related models and services to verify behavior and data ownership.
2. Design a clear layout for the application, domain logic, storage, integrations, and job execution. Decide what stays in Python services and what belongs in Mehur. Reuse established training, evaluation, and inference code where appropriate. Evaluate the current file-backed catalog against real migration and persistence needs.
3. Preserve the team’s workflows and data relationships. Cover the Label Studio annotator fleet, datasets and COCO exports, training, evaluation and tag analytics, inference pipelines and bundles, build nodes and benchmarks, cameras and video, VLM runs, synthetic data, augmentation, and the marketing studio. Preserve project scope, job state, existing records, and artifact relationships.
4. Make local operation the default. Put optional shared infrastructure under **Settings → Data Machine**. Legacy Data Machine can host shared files, Postgres, and Redis. Read legacy `chachkalica/docs/data-machine.md` and `chachkalica/datamachine/` before implementing its replacement. Preserve connection testing, copy and verification before switching, and recovery or detach behavior. Keep Settings reachable when an attached machine is unavailable.
5. Implement and test migration with fixtures or a disposable instance. Verify repeatability, interruption recovery, and conflicts. Keep production data and credentials out of the public repository.

### Frontend work

- Build the new Mehur interface once the backend contracts are established. Design for ML engineers and annotation operators who need to switch projects, see running jobs, diagnose failures, and drill into datasets, training, and evals.
- Explore a project switcher, persistent job activity, and dedicated workflow views. Keep domain terms users already recognize, including fleet, tags, eval, pipeline, bundle, and build node.
- Evolve Chachkalica’s green identity into a distinct Mehur visual system. Use shadcn for core controls, Emil’s skills for interaction and motion, and Magic UI or Skiper where the component fits. Keep dense tables, charts, and forms easy to scan. Cover keyboard use, reduced motion, and loading, empty, error, and disconnected states.
- Prioritize eval and tag analytics, training, fleet and datasets, then bundles, cameras, and video. Carry over the remaining capabilities as the backend supports them. Verify the frontend in a browser with representative data and real API responses.

Start by inspecting the legacy backend and defining the optional Data Machine boundary. Continue from the existing draft branch. For each slice, report which workflows are usable, which remain pending, and what was verified.

## Run and check Mehur

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```

Run `npm run dev` separately from the verification commands. The application listens at [127.0.0.1:3000](http://127.0.0.1:3000).
