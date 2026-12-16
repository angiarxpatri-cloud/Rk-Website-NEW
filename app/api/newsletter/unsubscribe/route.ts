import {NextResponse} from 'next/server';
import {db} from '../../../../src/cms/db.mjs';
import {tokenMatches} from '../../../../src/newsletter-policy.mjs';
export async function GET(req:Request){
 if(process.env.CMS_ENABLED!=='true'||!process.env.MONGODB_URI||!process.env.NEWSLETTER_UNSUBSCRIBE_SECRET)return NextResponse.json({message:'Unsubscribe is not configured. No record was changed.'},{status:503});
 const url=new URL(req.url);
 const email=String(url.searchParams.get('email')||'').trim().toLowerCase();
 const token=String(url.searchParams.get('token')||'');
 if(!tokenMatches(email,token,process.env.NEWSLETTER_UNSUBSCRIBE_SECRET))return NextResponse.json({message:'This unsubscribe link is not valid.'},{status:400});
 const result=await db().then(database=>database.collection('newsletter').updateOne({email},{$set:{status:'unsubscribed',unsubscribedAt:new Date()}}));
 if(!result.matchedCount)return NextResponse.json({message:'No matching subscription was found.'},{status:404});
 return NextResponse.json({message:'This address has been unsubscribed.',stored:true});
}
