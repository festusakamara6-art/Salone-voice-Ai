// Speaks any text in your cloned voice. The key stays on the server.
const {bump,ipKey}=require("../lib/common");
module.exports=async(req,res)=>{if(req.method!=="POST")return res.status(405).end();
const {ELEVENLABS_API_KEY:key,ELEVENLABS_VOICE_ID:voice}=process.env;if(!key||!voice)return res.status(503).end();
const text=String(req.body?.text||"").slice(0,800);if(!text)return res.status(400).end();
const now=new Date().toISOString();
if(!await bump("vip-"+ipKey(req)+"-"+now.slice(0,13),30)||!await bump("vday-"+now.slice(0,10),Number(process.env.VOICE_DAILY_LIMIT||200)))return res.status(429).end();
const r=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+encodeURIComponent(voice),{method:"POST",headers:{"xi-api-key":key,"content-type":"application/json"},body:JSON.stringify({text,model_id:process.env.VOICE_MODEL||"eleven_flash_v2_5"})});
if(!r.ok){console.error(r.status,await r.text());return res.status(502).end()}
res.setHeader("content-type","audio/mpeg");res.send(Buffer.from(await r.arrayBuffer()))};
