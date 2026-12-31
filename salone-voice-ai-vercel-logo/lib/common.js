const crypto=require("crypto");
const {initializeApp,cert,getApps}=require("firebase-admin/app");
const {getFirestore}=require("firebase-admin/firestore");
function db(){if(!getApps().length)initializeApp({credential:cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))});return getFirestore()}
// counts in Firestore, because Vercel functions do not keep memory
async function bump(key,max){const d=db(),ref=d.collection("limits").doc(key);
return d.runTransaction(async t=>{const n=((await t.get(ref)).data()?.n||0)+1;if(n>max)return false;t.set(ref,{n});return true})}
const ipKey=req=>crypto.createHash("sha256").update(String(req.headers["x-forwarded-for"]||"").split(",")[0]).digest("hex").slice(0,24);
const sha=t=>crypto.createHash("sha256").update(t).digest();
async function admin(req){const pass=process.env.ADMIN_PASSWORD||"";if(pass.length<8)return 500;
const key="bad-"+ipKey(req)+"-"+new Date().toISOString().slice(0,13);
if(((await db().collection("limits").doc(key).get()).data()?.n||0)>=5)return 429;
let k="";try{k=decodeURIComponent(req.headers["x-admin"]||"")}catch(e){}
if(crypto.timingSafeEqual(sha(k),sha(pass)))return 200;await bump(key,5);return 401}
module.exports={db,bump,ipKey,admin};
