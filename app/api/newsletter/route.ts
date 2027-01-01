import {NextResponse} from 'next/server';
import {db} from '../../../src/cms/db.mjs';
import {body,limit,HttpError} from '../../../src/cms/auth';
import {newsletterIssue} from '../../../src/newsletter-policy.mjs';
function reply(message:string,status:number,extra:Record<string,unknown>={}){return NextResponse.json({message,...extra},{status,headers:{'Cache-Control':'no-store'}});}
export async function POST(req:Request){
 if(process.env.CMS_ENABLED!=='true'||!(process.env.MONGODB_URI||process.env.MONGODB_TEST_URI)||!process.env.NEWSLETTER_UNSUBSCRIBE_SECRET)return reply('Newsletter subscription is not configured. No address was saved.',503);
 const origin=req.headers.get('origin');
 if(origin!==new URL(process.env.SITE_URL||'http://localhost:3000').origin)return reply('Origin not allowed.',403);
 try{
  const input=await body(req,2000);
  const issue=newsletterIssue(input);
  if(issue)return reply(issue,400);
  const email=String((input as {email:string}).email).trim().toLowerCase();
  await limit('newsletter-global',60,10);
  await limit('newsletter:'+email,5,10);
  const database=await db();
  const now=new Date();
  await database.collection('newsletter').updateOne({email},{$setOnInsert:{email,createdAt:now},$set:{status:'active',consentAt:now,consent:true},$unset:{unsubscribedAt:''}},{upsert:true});
  return reply('Your subscription is saved. No confirmation email was sent.',200,{stored:true});
 }catch(error){
  if(error instanceof HttpError)return reply(error.message,error.status);
  return reply('The subscription could not be saved.',503);
 }
}
