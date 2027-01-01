import {put,get} from '@vercel/blob';
import crypto from 'crypto';
const PATH='svu-students.enc.json';
function key(){return crypto.createHash('sha256').update(process.env.STUDIO_SECRET||'').digest()}
function enc(obj){const iv=crypto.randomBytes(12);const c=crypto.createCipheriv('aes-256-gcm',key(),iv);const data=Buffer.concat([c.update(JSON.stringify(obj),'utf8'),c.final()]);return JSON.stringify({iv:iv.toString('base64'),tag:c.getAuthTag().toString('base64'),data:data.toString('base64')})}
function dec(s){const o=JSON.parse(s);const d=crypto.createDecipheriv('aes-256-gcm',key(),Buffer.from(o.iv,'base64'));d.setAuthTag(Buffer.from(o.tag,'base64'));return JSON.parse(Buffer.concat([d.update(Buffer.from(o.data,'base64')),d.final()]).toString('utf8'))}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 try{
  if(req.method==='GET'){
   const r=await get(PATH,{access:'private',useCache:false}).catch(()=>null);
   if(!r||r.statusCode!==200)return res.json({ok:true,students:[]});
   const text=await new Response(r.stream).text();
   return res.json({ok:true,students:dec(text)});
  }
  if(req.method==='PUT'||req.method==='POST'){
   const students=Array.isArray(req.body?.students)?req.body.students.slice(0,500):null;
   if(!students)return res.status(400).json({ok:false,message:'بيانات غير صحيحة'});
   const clean=students.map(s=>({name:String(s.name||'').slice(0,120),user:String(s.user||'').slice(0,120),pass:String(s.pass||'').slice(0,200),phone:String(s.phone||'').slice(0,30),cat:['review','confirmed','unconfirmed'].includes(s.cat)?s.cat:'review'}));
   await put(PATH,enc(clean),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json',cacheControlMaxAge:0});
   return res.json({ok:true,count:clean.length});
  }
  res.setHeader('Allow','GET, PUT');return res.status(405).json({ok:false});
 }catch(e){return res.status(502).json({ok:false,message:'تعذر الحفظ على الخادم'})}
}
