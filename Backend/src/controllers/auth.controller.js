const userModel = require("../model/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const blacklistModel = require("../model/blacklist.model")

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};


/**
 * @name registerUserController
 * @description register a new user, expects username , password and email address in the require
 * @access public
 */
async function registerUserController(req,res){
const {username, email, password} = req.body;

if(!username || !password ||!email){
    return res.status(400).json({
        message:"username, password or email must be required"
    })
}

const isUserAlreadyExists = await userModel.findOne({
    $or:[{username},{email}]
})

if(isUserAlreadyExists){
    return res.status(400).json({
        message:"this user is already exists"
    })
}

const hash = await bcrypt.hash(password,10);

const user = await userModel.create({
    username,
    email,
    password:hash
})

const token = jwt.sign({
    id:user._id,
    username:user.username
},process.env.JWT_SECRET,{
    expiresIn:"1d"
})

res.cookie("token",token, cookieOptions)

res.status(201).json({
    message:"User register successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
})

}

/**
 * @name loginUserController
 * @description login a new user, expects username , password and email address in the require
 * @access public
 */
async function loginUserController(req,res){
    const {email, password }= req.body

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"invaild email and password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
       return res.status(400).json({
            message:"invaild email and password"
        }) 
    }

    const token = jwt.sign({
    id:user._id,
    username:user.username
},process.env.JWT_SECRET,{
    expiresIn:"1d"
})

res.cookie("token",token, cookieOptions)

res.status(200).json({
    message:"user login successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
})
}

/**
 * @name logoutUserController
 * @description logout a user, and add token to blacklist 
 * @access public
 */
async function logoutUserController(req,res){
    const token = req.cookies.token

    if(token){
        await blacklistModel.create({token})
    }

    res.clearCookie("token")

    res.status(200).json({
        message:"user logout successfully"
    })
}

/**
 * @name getMeUserController
 * @description get current log user details
 * @access private
 */
async function getMeUserController(req,res){
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message:"user details fetch successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}


module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeUserController
}
