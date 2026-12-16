export async function register(){if(process.env.NEXT_RUNTIME==='nodejs'){const {validateRuntime}=await import('./src/backend/config.mjs');validateRuntime()}}
