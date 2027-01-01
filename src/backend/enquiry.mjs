import {createHash,randomUUID} from 'node:crypto';
export const terminalStatuses=['Converted','Closed','Rejected','Spam'];
export function digest(value){return createHash('sha256').update(value).digest('hex')}
export function reference(id){return 'RK-'+id.toUpperCase()}
export function leadScope(module){return module==='quotes'?{type:'Request a quote'}:{type:{$ne:'Request a quote'}}}
export function prepareLead(input,env=process.env,now=new Date(),id=randomUUID()){
 const {requestKey,...value}=input;delete value.website;const jobs=[];
 if(env.SMTP_ENABLED==='true'&&env.ENQUIRY_NOTIFICATION_EMAIL)jobs.push({id:'sales',kind:'sales',status:'pending',attempts:0,nextAt:now});
 if(env.SMTP_ENABLED==='true'&&env.SMTP_ACKNOWLEDGEMENT==='true')jobs.push({id:'customer',kind:'customer',status:'pending',attempts:0,nextAt:now});
 return {id,reference:reference(id),...value,status:'New',leadVersion:0,priority:'Normal',createdAt:now,updatedAt:now,history:[{status:'New',actor:'public-form',at:now}],jobs,readBy:[],dedupeKey:digest(requestKey),payloadHash:digest(JSON.stringify(value))};
}
export function retryJob(attempts,now=new Date()){return attempts>=5?{status:'failed',nextAt:now}:{status:'retry',nextAt:new Date(now.getTime()+Math.min(60,2**attempts)*60000)}}
export function dueFollowup(lead,today){return !!lead.assignedTo&&!!lead.followUp&&lead.followUp<=today&&!terminalStatuses.includes(lead.status)}
