// Minimal readiness decision; dependency failures never expose infrastructure details.
export async function ready({enabled,checkDatabase,checkSeed,checkStorage}){
 if(!enabled)return false;
 try{return (await checkDatabase())===true&&(await checkSeed())===true&&(await checkStorage())===true}catch{return false}
}
