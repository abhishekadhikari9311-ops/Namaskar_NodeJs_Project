 const  {DataTypes}=require("sequelize")
const sequelize = require("../config/dbConfig")

const User=(sequelize,DataTypes)=>{
let user=sequelize.define("user",{
    userName:{
        type:DataTypes.STRING,allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,unique:true
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    otp:{
        type:DataTypes.STRING,       
    },
    otp_Expires_At:{
        type:DataTypes.DATE
    }
})
return user
}


 
module.exports=User