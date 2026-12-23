import { resolve } from "node:path"

export function workspaceDirectory() {
  return resolve(process.env.MEHUR_DATA_DIR || ".mehur")
}
