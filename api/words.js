const {db,admin}=require("../lib/common");
module.exports=async(req,res)=>{const d=db(),words=d.collection("words"),audio=d.collection("audio");
if(req.method==="GET"){
if(req.query.audio){const a=(await audio.doc(String(req.query.audio)).get()).data();
const m=a&&a.data.match(/^data:(audio\/[\w.+-]+)[^,]*;base64,(.*)$/);if(!m)return res.status(404).end();
res.setHeader("content-type",m[1]);return res.send(Buffer.from(m[2],"base64"))}
const s=await words.limit(1000).get();
return res.json(s.docs.map(x=>({...x.data(),id:x.id,audio:x.data().audio?"/api/words?audio="+x.id:""})))}
const c=await admin(req);if(c!==200)return res.status(c).json({});
if(req.method==="DELETE"){const id=String(req.query.id);await words.doc(id).delete();await audio.doc(id).delete();return res.json({})}
const w=req.body||{},id=String(w.id);if(!/^w\d+$/.test(id))return res.status(400).json({});
const clip=/^data:audio\//.test(w.audio)&&w.audio.length<=210000?w.audio:"";
if(clip)await audio.doc(id).set({data:clip});
await words.doc(id).set({lang:String(w.lang).slice(0,40),word:String(w.word).slice(0,300),meaning:String(w.meaning).slice(0,300),audio:!!clip});
res.json({})};
