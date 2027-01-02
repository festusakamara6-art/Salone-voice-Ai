const {db,bump,ipKey}=require("../lib/common");
module.exports=async(req,res)=>{if(req.method!=="POST")return res.status(405).end();
const msgs=(req.body?.messages||[]).slice(-12).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content)}));
if(!msgs.length||JSON.stringify(msgs).length>60000)return res.status(400).json({});
const now=new Date().toISOString();
if(!await bump("ip-"+ipKey(req)+"-"+now.slice(0,13),60)||!await bump("day-"+now.slice(0,10),Number(process.env.DAILY_LIMIT||500)))return res.status(429).json({});
const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":process.env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","content-type":"application/json"},body:JSON.stringify({model:process.env.MODEL||"claude-sonnet-5-6",max_tokens:1000,messages:msgs})});
if(!r.ok){console.error(r.status,await r.text());return res.status(502).json({})}
const d=await r.json(),text=d.content.filter(c=>c.type==="text").map(c=>c.text).join("");
const q=String(req.body.question||"").slice(0,1000);
if(q)await db().collection("questions").add({q,a:text.slice(0,3000),at:Date.now()}).catch(e=>console.error(e));
res.json({text})};
