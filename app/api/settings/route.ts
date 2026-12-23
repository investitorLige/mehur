export function GET() {
  return Response.json({
    workspace: { storageMode: "local" },
    integrations: { dataMachine: { status: "not_configured", required: false } },
  })
}
