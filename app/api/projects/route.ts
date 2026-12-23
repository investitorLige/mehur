import {
  createProject,
  InvalidProjectError,
  listProjects,
  ProjectExistsError,
} from "@/server/projects/store"

export const runtime = "nodejs"

export async function GET() {
  try {
    return Response.json(
      { projects: await listProjects() },
      { headers: { "Cache-Control": "no-store" } }
    )
  } catch (error) {
    console.error("Could not list Mehur projects", error)
    return Response.json({ error: "Could not load projects." }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0]
  if (contentType?.trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Send the project as JSON." }, { status: 415 })
  }

  let input: unknown
  try {
    input = await request.json()
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 })
  }

  try {
    return Response.json({ project: await createProject(input) }, { status: 201 })
  } catch (error) {
    if (error instanceof InvalidProjectError) {
      return Response.json({ error: error.message }, { status: 400 })
    }
    if (error instanceof ProjectExistsError) {
      return Response.json({ error: error.message }, { status: 409 })
    }

    console.error("Could not create a Mehur project", error)
    return Response.json({ error: "Could not save the project." }, { status: 500 })
  }
}
