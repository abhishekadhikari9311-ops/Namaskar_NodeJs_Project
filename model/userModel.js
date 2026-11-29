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
    }
})
return user
}


 
module.exports=User