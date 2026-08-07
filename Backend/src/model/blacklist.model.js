const mongoose = require("mongoose");

const blacklistTokenSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is required for add in blacklist"]
    }
},{
 timestamps:true   
})

const blacklistModel = mongoose.model("blacklistTokens",blacklistTokenSchema)

module.exports = blacklistModel