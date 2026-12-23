# Mehur

Mehur is the successor to Chachkalica, a self-hosted workspace for annotation,
datasets, training, and evaluation.

## Local development

```sh
npm ci
npm run dev
```

Open [Mehur](http://localhost:3000). This first backend slice runs on loopback
and stores project records under `.mehur/projects/`. Set `MEHUR_DATA_DIR` to
an absolute path to use another local data directory.

| Endpoint | Behavior |
| --- | --- |
| `GET /api/projects` | List local projects by slug |
| `POST /api/projects` | Create a project from a JSON object with `name` and `slug` |
| `GET /api/settings` | Read workspace mode and Data Machine status |

Data Machine is optional. This slice exposes its unconfigured state and uses
local storage. Connection setup and migration from Chachkalica are pending.

Route handlers live under `app/api/`. Project persistence and workspace paths
live under `server/`.
