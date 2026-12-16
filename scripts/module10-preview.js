// Offline document viewer adapter. Actual React events are not hydrated by source snapshots.
// Never substitutes a synthetic certificate; remote originals may fail to load offline.
function bindCertificatePreview(container){
 for(const trigger of container.querySelectorAll('.cert-view-trigger')){
  if(trigger.dataset.previewBound)return;
  trigger.dataset.previewBound='1';const dialog=trigger.nextElementSibling;if(!dialog||dialog.tagName!=='DIALOG')continue;
  let zoom=1;const stage=dialog.querySelector('.cert-image-scroll'),status=stage.querySelector('[role="status"]'),reset=dialog.querySelector('[data-cert-action="reset"]'),out=dialog.querySelector('[data-cert-action="out"]'),inside=dialog.querySelector('[data-cert-action="in"]');
  const update=()=>{const image=stage.querySelector('img');if(image)image.style.width=zoom*100+'%';reset.textContent='Reset '+Math.round(zoom*100)+'%';out.disabled=zoom<=1;inside.disabled=zoom>=3;};
  trigger.addEventListener('click',()=>{zoom=1;stage.querySelector('img')?.remove();const image=document.createElement('img');image.alt='Company-published original document';image.style.maxWidth='none';image.addEventListener('error',()=>{image.remove();status.textContent='Image could not be loaded. Open the original company source below.'});status.textContent='Original document is loaded only when requested.';stage.prepend(image);image.src=dialog.dataset.documentSource;update();dialog.showModal()});
  dialog.querySelector('[aria-label="Close certificate viewer"]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{stage.querySelector('img')?.remove();trigger.focus()});
  out.addEventListener('click',()=>{zoom=Math.max(1,zoom-.25);update()});inside.addEventListener('click',()=>{zoom=Math.min(3,zoom+.25);update()});reset.addEventListener('click',()=>{zoom=1;update()});
 }
}
