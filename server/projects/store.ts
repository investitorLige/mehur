import { randomUUID } from "node:crypto"
import { link, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"

import { workspaceDirectory } from "../workspace/storage"

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

type Project = {
  name: string
  slug: string
  createdAt: string
}

export class InvalidProjectError extends Error {}
export class ProjectExistsError extends Error {}

function hasCode(error: unknown, code: string) {
  return error instanceof Error && "code" in error && error.code === code
}

export async function listProjects(): Promise<Project[]> {
  const directory = join(workspaceDirectory(), "projects")
  const entries = await readdir(directory, { withFileTypes: true }).catch(
    (error: unknown) => {
      if (hasCode(error, "ENOENT")) return []
      throw error
    }
  )

  const files = entries.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".json")
  )
  const projects = await Promise.all(
    files.map(async (file) => {
      const json = await readFile(join(directory, file.name), "utf8")
      return JSON.parse(json) as Project
    })
  )

  return projects.sort((first, second) => first.slug.localeCompare(second.slug))
}

export async function createProject(input: unknown): Promise<Project> {
  if (
    typeof input !== "object" ||
    input === null ||
    !("name" in input) ||
    !("slug" in input)
  ) {
    throw new InvalidProjectError("Provide a project name and slug.")
  }

  const name = typeof input.name === "string" ? input.name.trim() : ""
  const slug = typeof input.slug === "string" ? input.slug.trim() : ""

  if (!name || name.length > 80) {
    throw new InvalidProjectError("The project name must be 1 to 80 characters.")
  }
  if (slug.length > 63 || !slugPattern.test(slug)) {
    throw new InvalidProjectError(
      "Use up to 63 lowercase letters, numbers, and single hyphens in the slug."
    )
  }

  const project: Project = { name, slug, createdAt: new Date().toISOString() }
  const directory = join(workspaceDirectory(), "projects")
  await mkdir(directory, { recursive: true, mode: 0o700 })

  const temporaryFile = join(directory, "." + randomUUID() + ".tmp")
  try {
    await writeFile(temporaryFile, JSON.stringify(project) + "\n", {
      flag: "wx",
      mode: 0o600,
    })
    // Only complete records become visible, and concurrent creates cannot replace them.
    await link(temporaryFile, join(directory, slug + ".json"))
  } catch (error) {
    if (hasCode(error, "EEXIST")) {
      throw new ProjectExistsError("A project with this slug already exists.")
    }
    throw error
  } finally {
    await rm(temporaryFile, { force: true }).catch((error: unknown) => {
      console.error("Could not remove a temporary Mehur project file", error)
    })
  }

  return project
}
