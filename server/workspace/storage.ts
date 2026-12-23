import { resolve } from "node:path"

export function workspaceDirectory() {
  const configuredDirectory = process.env.MEHUR_DATA_DIR

  return configuredDirectory
    ? resolve(/* turbopackIgnore: true */ configuredDirectory)
    : resolve(process.cwd(), ".mehur")
}
