const {db,admin}=require("../lib/common");
module.exports=async(req,res)=>{const c=await admin(req);if(c!==200)return res.status(c).json({});
const s=await db().collection("questions").orderBy("at","desc").limit(100).get();res.json(s.docs.map(x=>x.data()))};
