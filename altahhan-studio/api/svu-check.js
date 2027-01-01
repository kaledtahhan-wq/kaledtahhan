const API='https://pgadminad.syriantec.com';
const APP_SECRET=process.env.SVU_APP_SECRET||'qwjkeh17231h98uabdvqwqet563ur3hrgfte5r7ewd,ql3mrnjhu712e2enbhsagd78';
async function jfetch(url,opts){const c=new AbortController();const t=setTimeout(()=>c.abort(),20000);try{const r=await fetch(url,{...opts,signal:c.signal});const j=await r.json().catch(()=>({}));return{r,j}}finally{clearTimeout(t)}}
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'method'})}
 const {username,password}=req.body||{};
 if(!username||!password)return res.status(400).json({ok:false,error:'missing',message:'أدخل اسم المستخدم وكلمة المرور'});
 try{
  const a=await jfetch(API+'/api/token/app',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:APP_SECRET})});
  if(!a.j.token)return res.status(502).json({ok:false,error:'app_token',message:'تعذر الاتصال بموقع الجامعة، حاول بعد قليل'});
  const l=await jfetch(API+'/api/Auth/Login',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.j.token},body:JSON.stringify({username,password})});
  if(!l.j.success||!l.j.result?.token)return res.status(401).json({ok:false,error:'login',message:'فشل تسجيل الدخول: '+(l.j.message||'تحقق من اسم المستخدم وكلمة المرور')});
  const sid=l.j.result.user?.studentId||l.j.result.user?.id;
  const p=await jfetch(API+'/api/Students/GetStudentProfileDetails/'+sid,{headers:{Authorization:'Bearer '+l.j.result.token}});
  const msgs=(p.j.studentAdmissionMessages||[]).slice().sort((x,y)=>new Date(y.messageDatetime)-new Date(x.messageDatetime));
  if(!msgs.length)return res.json({ok:true,empty:true,message:'لا توجد إشعارات'});
  const m=msgs[0];
  return res.json({ok:true,last:{date:m.messageDatetime||'',text:String(m.message||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim(),checkerNote:m.checkerNote||'',requiresStudentAction:!!m.requiresStudentAction}});
 }catch(e){return res.status(502).json({ok:false,error:'upstream',message:'تعذر الاتصال بموقع الجامعة، حاول بعد قليل'})}
}
