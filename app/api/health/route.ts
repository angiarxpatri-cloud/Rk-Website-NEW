// Liveness only. No public environment, version, storage or DB diagnostics.
export const dynamic='force-dynamic';export function GET(){return Response.json({status:'ok'},{headers:{'Cache-Control':'no-store'}})}
