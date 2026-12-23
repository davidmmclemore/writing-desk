export function safeUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}}
export function plain(value){return String(value||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();}
// Paragraphs are HTML, so their words arrive escaped. Only for text that is shown as text, after plain().
function words(value){return value.replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');}
export function dateKey(date=new Date(),zone='America/Chicago'){return new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(date);}
export function openProject(p){return !p.archived&&p.stage!=='finished';}
export function plannedEvents(projects){return projects.filter(p=>!p.data.archived).flatMap(p=>[['draftDate','Draft due'],['deliveryDate','Delivery'],['publishDate','Publication plan'],['sessionDate','Writing session'],['followupDate','Follow up']].filter(([k])=>p.data[k]).map(([k,label])=>({id:p.id,key:k,title:p.data.title,date:p.data[k],label}))).sort((a,b)=>a.date.localeCompare(b.date));}
export function mapSource(source,r,base){const id=String(r.id);let title=r.title||r.final_title||r.prompt||'Untitled';let status=r.status||'open';let url=base;let stage=r.stage||'';let summary=r.description||r.summary||r.central_claim||'';if(source==='piece'){url=base+'/the-piece/assignments/'+id;status=r.status==='published'?'finished':r.status||'open';}
if(source==='paragraph-drafts'){title=r.reference||r.prompt||'Paragraph draft · '+r.draft_date;summary=plain(r.body);status='open';stage='drafting';}
if(source==='paragraphs'){title=r.title||'Saved paragraph';summary=plain(r.body);status='saved';url=r.url||base;}
if(source==='ideas'){url=base+'/?idea='+id;title=r.final_title||r.title||'Untitled idea';status=r.status||r.stage||'idea';}
if(source==='bible-margins'){url=base+'/items/'+id;summary=r.content_text||'';status='reference';}
if(source==='study'){url=base+'/studies/'+id;status=r.status||'active';}
return {id,title:String(title).slice(0,300),status,url:safeUrl(url),stage,summary:(source.startsWith('paragraph')?words(plain(summary)):plain(summary)).slice(0,500),nextAction:r.next_step||'',format:r.format||r.kind||'',modified:r.updated_at||r.created_at||'',dueDate:r.due_at?.slice(0,10)||''};}
export function importBook(raw){const manifest=raw.manifest||raw; if(!manifest.title||!Array.isArray(manifest.chapters))throw new Error('Choose a _book.json manifest or a JSON metadata export.');return {title:manifest.title,stage:manifest.chapters.length&&manifest.chapters.every(c=>c.status==='final')?'finished':'drafting',format:'Book',onDesk:true,commitment:false,nextAction:'Choose the next chapter to work on',description:`${manifest.chapters.length} manuscript items · metadata imported`,notes:'',chapters:manifest.chapters.map(c=>({id:c.id,title:c.title,status:c.status||'draft'}))};}
