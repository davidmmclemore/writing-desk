// One Great Paragraph is moving its writing from the shared database to files in
// OneDrive. Its server says which of the two is in charge, and returns the current
// writing once the files are. See docs/INTEGRATIONS.md.
const lists={'paragraphs':'paragraphs','paragraph-drafts':'drafts'};
export class ParagraphsUnavailable extends Error{}
const unavailable=why=>new ParagraphsUnavailable(`One Great Paragraph could not be read (${why}). Nothing here was changed. Try again in a moment.`);
function readerUrl(base,list){let url;try{url=new URL(`/api/storage/reader/v1/${list}`,base);}catch{throw unavailable('its address is not valid');}
const local=['localhost','127.0.0.1'].includes(url.hostname);if(url.protocol!=='https:'&&!local)throw unavailable('its address is not valid');return url;}
// The rows of `source` from the files, or null while the database is in charge.
// Anything unclear is an error. The caller marks records that are missing from a
// list as unavailable, and must never fall back to old rows without saying so.
export async function fileParagraphs(source,{base,token,request=fetch}){
if(!base||!Object.hasOwn(lists,source))return null;
const list=lists[source],url=readerUrl(base,list);
if(!token)throw unavailable('sign in again');
let response,body;
// A redirect is never followed: the session belongs to this one address.
try{response=await request(url,{headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});body=await response.json();}catch{throw unavailable('no usable answer');}
// The files belong to one person. Everyone else's writing is still in the database.
if(response.status===403&&body?.error==='not-this-owner')return null;
if(!response.ok)throw unavailable(body?.error==='reauthorization-required'?'its OneDrive connection needs attention':'its library is not complete right now');
if(body?.version!==1)throw unavailable('it answered in an unknown form');
// Test copies must never be taken for the real library.
if(body.target!=='production')throw unavailable('this is a test copy');
if(body.authority==='original')return null;
const rows=body[list];
if(body.authority!=='files'||!Array.isArray(rows)||rows.some(r=>typeof r?.id!=='string'||!r.id||typeof r.body!=='string')||new Set(rows.map(r=>r.id)).size!==rows.length)throw unavailable('it answered in an unknown form');
return rows.filter(r=>!r.is_archived);
}
