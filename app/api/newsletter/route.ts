import {NextResponse} from 'next/server';
import {db} from '../../../src/cms/db.mjs';
import {limit,HttpError} from '../../../src/cms/auth';
import {newsletterIssue,unsubscribeToken} from '../../../src/newsletter-policy.mjs';
function reply(message:string,status:number,extra:Record<string,unknown>={}){return NextResponse.json({message,...extra},{status});}
export async function POST(req:Request){
 if(process.env.CMS_ENABLED!=='true'||!process.env.MONGODB_URI||!process.env.NEWSLETTER_UNSUBSCRIBE_SECRET)return reply('Newsletter subscription is not configured. No address was saved.',503);
 const origin=req.headers.get('origin');
 if(origin!==new URL(process.env.SITE_URL||'http://localhost:3000').origin)return reply('Origin not allowed.',403);
 let input:unknown;
 try{input=await req.json();}catch{return reply('JSON required.',415);}
 const issue=newsletterIssue(input);
 if(issue)return reply(issue,400);
 const email=String((input as {email:string}).email).trim().toLowerCase();
 try{
  await limit('newsletter:'+email,5,10);
  const database=await db();
  const now=new Date();
  await database.collection('newsletter').updateOne({email},{$setOnInsert:{email,createdAt:now},$set:{status:'active',consentAt:now,consent:true}},{upsert:true});
  const token=unsubscribeToken(email,process.env.NEWSLETTER_UNSUBSCRIBE_SECRET);
  const unsubscribeUrl=new URL('/api/newsletter/unsubscribe?token='+encodeURIComponent(token)+'&email='+encodeURIComponent(email),process.env.SITE_URL||'http://localhost:3000').toString();
  return reply('Your subscription is saved. No confirmation email was sent.',200,{stored:true,unsubscribeUrl});
 }catch(error){
  if(error instanceof HttpError)return reply(error.message,error.status);
  return reply('The subscription could not be saved.',500);
 }
}
