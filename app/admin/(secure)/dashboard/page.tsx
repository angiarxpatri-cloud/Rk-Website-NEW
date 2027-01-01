import {identity} from '../../../../src/cms/auth';
import {redirect} from 'next/navigation';
import {db} from '../../../../src/cms/db.mjs';
import {allowed,portalModules} from '../../../../src/cms/policy.mjs';
import Link from 'next/link';
import {formatWhen,titleCase,workerIsStale} from '../../../../src/cms/admin-display.mjs';
import type {CmsValue} from '../../../../src/cms/values';

export default async function Dashboard(){
 const u=await identity(true);
 if(!u)redirect('/admin/login');
 const d=await db();
 const c=d.collection('content'),l=d.collection('enquiries');
 const stats:[string,number,string][]=[];
 for(const [label,module,filter] of [['Published products','products',{published:{$type:'object'}}],['Product categories','product-categories',{published:{$type:'object'}}],['Published blogs','blogs',{published:{$type:'object'}}],['Public certificates','certifications',{published:{$type:'object'},'published.publicVisibility':'yes'}]] as const)if(allowed(u.role,module,'view'))stats.push([label,await c.countDocuments({module,...filter}),module]);
 if(allowed(u.role,'media','view'))stats.push(['Media files',await d.collection('media').countDocuments({}),'media']);
 if(allowed(u.role,'enquiries','view'))stats.push(['New enquiries',await l.countDocuments({status:'New',type:{$ne:'Request a quote'}}),'enquiries'],['New quotations',await l.countDocuments({status:'New',type:'Request a quote'}),'quotes']);
 if(allowed(u.role,'enquiries','view'))stats.push(['Converted enquiries',await l.countDocuments({status:'Converted',type:{$ne:'Request a quote'}}),'enquiries'],['All enquiries',await l.countDocuments({type:{$ne:'Request a quote'}}),'enquiries']);
 if(allowed(u.role,'users','view'))stats.push(['Administrator accounts',await d.collection('users').countDocuments({active:true}),'users']);
 const pending=await c.find({state:{$in:['draft','pending','approved']}},{projection:{module:1,key:1,state:1,updatedAt:1}}).sort({updatedAt:-1}).limit(50).toArray();
 const visible=pending.filter(x=>portalModules.includes(x.module)&&allowed(u.role,x.module,'view'));
 const activity=allowed(u.role,'audit-logs','view')?await d.collection('audit').find({},{projection:{action:1,module:1,record:1,createdAt:1}}).sort({createdAt:-1}).limit(8).toArray():[];
 const trends=allowed(u.role,'enquiries','view')?await l.aggregate([{$match:{type:{$ne:'Request a quote'},createdAt:{$gte:new Date(Date.now()-180*86400000)}}},{$group:{_id:{$dateToString:{format:'%Y-%m',date:'$createdAt'}},count:{$sum:1}}},{$sort:{_id:1}}]).toArray():[];
 const approvers=await d.collection('users').countDocuments({active:true,role:{$in:['compliance','super_admin']}});
 const publicCerts=await c.countDocuments({module:'certifications',published:{$type:'object'},'published.publicVisibility':'yes'});
 const worker=await d.collection('config').findOne({_id:'worker' as CmsValue});
 const liveChecks=[
  {ok:approvers>=2,label:approvers>=2?'A second reviewer account is available.':'Create a separate Compliance reviewer in Users before editing live sensitive content.',href:'/admin/users'},
  {ok:process.env.ENQUIRY_ENABLED==='true',label:process.env.ENQUIRY_ENABLED==='true'?'Online enquiry forms can save submissions.':'Online enquiry forms are disabled, so website submissions will not reach Enquiries or Quotations.',href:'/admin/enquiries'},
  {ok:process.env.SMTP_ENABLED==='true',label:process.env.SMTP_ENABLED==='true'?'Email notifications are enabled.':'Email notifications are disabled until SMTP credentials are configured.',href:'/admin/health'},
  {ok:!workerIsStale(worker?.lastCompleted),label:!workerIsStale(worker?.lastCompleted)?'Background worker completed recently.':'Background worker has not completed recently. Scheduled articles and follow-up alerts will wait until it runs.',href:'/admin/health'},
  {ok:publicCerts>0,label:publicCerts>0?publicCerts+' certificate records are approved for the public register.':'No certificates are approved for the public register.',href:'/admin/certifications'},
  {ok:process.env.SEO_INDEXING==='true',label:process.env.SEO_INDEXING==='true'?'Search indexing is enabled.':'Search indexing is disabled until public launch is confirmed.',href:'/admin/seo'}
 ];
 return <><div className="ad-heading"><div><div className="ad-kicker">OPERATIONS / OVERVIEW</div><h1>Website overview</h1><p>Live counts from the configured MongoDB database.</p></div><span className="ad-pill">Database connected</span></div><section className="ad-panel"><h2>Live readiness</h2><p>These checks show whether the admin workflow and public website can operate after launch.</p><div className="ad-live-checks">{liveChecks.map(item=><Link href={item.href} key={item.label} className={'ad-live-check'+(item.ok?' is-ok':' is-warn')}><b>{item.ok?'Ready':'Needs attention'}</b><span>{item.label}</span></Link>)}</div></section><div className="ad-kpis">{stats.map(([name,value,module])=><Link href={'/admin/'+module} key={name} className="ad-card"><span>{name}</span><strong>{value}</strong><small>Manage module →</small></Link>)}</div><div className="ad-dashboard-grid"><section className="ad-panel"><h2>Enquiry activity</h2><p>Last 180 days · actual submissions</p>{trends.length?trends.map(t=><div className="ad-chart-row" key={t._id}><span>{t._id}</span><div><i style={{width:(t.count/Math.max(...trends.map(x=>x.count))*100)+'%'}}/></div><b>{t.count}</b></div>):<div className="ad-empty">No visible enquiry trend data.</div>}</section><section className="ad-panel"><h2>Editorial queue</h2><p>Recent drafts and review items</p>{visible.length?visible.map(r=><Link className="ad-queue" href={'/admin/'+r.module} key={String(r._id)}><span>{r.key}<small>{r.module}</small></span><span className="ad-pill">{titleCase(r.state)}</span></Link>):<div className="ad-empty">No outstanding content in your visible modules.</div>}</section>{allowed(u.role,'audit-logs','view')&&<section className="ad-panel"><h2>Recent administration</h2><p>Latest recorded actions</p>{activity.length?activity.map(row=><div className="ad-queue" key={String(row._id)}><span>{titleCase(row.action)}<small>{row.module}{row.record?' / '+row.record:''}</small></span><span className="ad-pill">{formatWhen(row.createdAt)}</span></div>):<div className="ad-empty">No audit records.</div>}</section>}</div></>
}
