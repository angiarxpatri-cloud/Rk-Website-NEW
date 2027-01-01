import {NextResponse} from 'next/server';
import {db} from '../../../../src/cms/db.mjs';
import {tokenMatches} from '../../../../src/newsletter-policy.mjs';
const reply=(data:Record<string,unknown>,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
export async function GET(req:Request){
 if(process.env.CMS_ENABLED!=='true'||!(process.env.MONGODB_URI||process.env.MONGODB_TEST_URI)||!process.env.NEWSLETTER_UNSUBSCRIBE_SECRET)return reply({message:'Unsubscribe is not configured. No record was changed.'},503);
 const url=new URL(req.url);
 const email=String(url.searchParams.get('email')||'').trim().toLowerCase();
 const token=String(url.searchParams.get('token')||'');
 if(!email||email.length>180||!tokenMatches(email,token,process.env.NEWSLETTER_UNSUBSCRIBE_SECRET))return reply({message:'This unsubscribe link is not valid.'},400);
 try{
  const result=await (await db()).collection('newsletter').updateOne({email},{$set:{status:'unsubscribed',unsubscribedAt:new Date()}});
  if(!result.matchedCount)return reply({message:'No matching subscription was found.'},404);
  return reply({message:'This address has been unsubscribed.',stored:true});
 }catch{return reply({message:'The subscription could not be updated. Please try again later.'},503);}
}
