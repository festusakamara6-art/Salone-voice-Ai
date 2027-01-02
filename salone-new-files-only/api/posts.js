const {db,admin}=require("../lib/common");
module.exports=async(req,res)=>{const posts=db().collection("posts");
if(req.method==="GET"){const s=await posts.orderBy("at","desc").limit(200).get();
return res.json(s.docs.map(x=>({...x.data(),id:x.id})).filter(p=>p.tribes.length))}
const c=await admin(req);if(c!==200)return res.status(c).json({});
if(req.method!=="POST")return res.status(405).end();
const b=req.body||{},title=String(b.title||"").trim().slice(0,200),text=String(b.text||"").trim().slice(0,5000);
if(!title||!text)return res.status(400).json({});
const tribes=(Array.isArray(b.tribes)?b.tribes:[]).slice(0,20).map(t=>String(t).slice(0,30));
const id=/^p\d+$/.test(b.id)?b.id:"p"+Date.now();
await posts.doc(id).set({title,text,tribes,at:Date.now()});res.json({id})};
