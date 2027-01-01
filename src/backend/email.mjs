import {smtpConfig} from './config.mjs';
export function brandedMail(message){const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');return {...message,html:`<div style="margin:0;padding:24px;background:#f3f7f2;font-family:Arial,sans-serif;color:#14241c"><div style="max-width:600px;margin:auto;background:#ffffff;border:1px solid #d5e0d6"><div style="background:#102d23;color:#ffffff;padding:24px;font-size:20px;font-weight:bold">RK Life Care Inc</div><div style="padding:24px;line-height:1.7;overflow-wrap:anywhere">${message.text.split('\n').map(line=>`<p style="margin:0 0 12px">${esc(line)}</p>`).join('')}</div><div style="padding:16px 24px;border-top:1px solid #d5e0d6;font-size:12px">Transactional business communication · Not a marketing subscription.</div></div></div>`}}
export function mailFor(lead,job,env=process.env){
 const to=job.kind==='sales'?env.ENQUIRY_NOTIFICATION_EMAIL:lead.email;
 if(!to)throw Error('Recipient not configured');
 const destination=env.RK_ENV==='production'?to:env.SMTP_TEST_RECIPIENT;
 if(!destination)throw Error('Non-production SMTP requires a test recipient');
 const ref=lead.reference||lead.id;
 if(job.kind==='sales')return brandedMail({to:destination,subject:`RK Life Care | New business enquiry ${ref}`,text:`A new business enquiry has been saved.\nReference: ${ref}\nOpen the authorized administration dashboard to review details.\n${String(env.SITE_URL||'').replace(/\/+$/,'')}/admin/${lead.type==='Request a quote'?'quotes':'enquiries'}`});
 if(job.kind==='customer')return brandedMail({to:destination,subject:`RK Life Care | Enquiry received ${ref}`,text:`Thank you for contacting RK Life Care Inc.\nYour business enquiry has been recorded.\nReference: ${ref}\nOur team will review your requirements. This acknowledgement is not a commercial commitment.`});
 if(job.kind==='quote'&&lead.quotation?.state==='approved'&&lead.quotation.version===job.quoteVersion&&lead.quotation.expiry>=new Date().toISOString().slice(0,10))return brandedMail({to:destination,subject:`RK Life Care | Approved quotation ${lead.quotation.reference}`,text:`Please find the approved business quotation attached.\nReference: ${lead.quotation.reference}\nPlease contact our sales team for clarification.`});
 throw Error('Unsupported or superseded notification');
}
export async function smtp(env=process.env){const config=smtpConfig(env);if(!config)return null;const {default:nodemailer}=await import('nodemailer');return nodemailer.createTransport(config)}
