const {admin}=require("../lib/common");
module.exports=async(req,res)=>res.status(await admin(req)).json({});
