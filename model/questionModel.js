const {DataTypes}= require("sequelize")
const sequelize=require("../config/dbConfig")

const Question=(sequelize,DataTypes)=>{
    let question= sequelize.define("question",{
        questionName:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        questionImage:{
            type:DataTypes.STRING,            
        },
        userId:{
            type:DataTypes.STRING
        }
    })
    return question
}
module.exports=Question