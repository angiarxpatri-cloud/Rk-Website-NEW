import {editorialPublishIssue} from './editorial-policy.mjs';
import {contentMediaWarning,productEvidenceImage} from './media-policy.mjs';
export function shouldPublish(row,now=new Date()){
 if(!row||row.module!=='blogs'||row.state!=='approved'||row.draft?.status!=='scheduled')return false;
 if(typeof row.draft.publishAt!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(row.draft.publishAt))return false;
 if(row.draft.publishAt>now.toISOString().slice(0,16))return false;
 return editorialPublishIssue(row.draft)===null&&(!row.draft.image||!!productEvidenceImage(row.draft.image))&&!contentMediaWarning('blogs',row.draft);
}
export async function publishDueArticles(database,now=new Date()){
 const rows=await database.collection('content').find({module:'blogs',state:'approved','draft.status':'scheduled','draft.publishAt':{$lte:now.toISOString().slice(0,16)}},{projection:{draft:1,state:1,module:1,version:1}}).limit(50).toArray();
 let count=0;
 for(const row of rows){
  if(!shouldPublish(row,now))continue;
  const updated=await database.collection('content').updateOne({_id:row._id,state:'approved',version:row.version},{$set:{state:'published',published:row.draft,updatedAt:now},$inc:{version:1},$push:{history:{$each:[{action:'scheduled-publish',actor:'scheduler',at:now}],$slice:-25}}});
  if(updated.modifiedCount)count+=1;
 }
 return count;
}
