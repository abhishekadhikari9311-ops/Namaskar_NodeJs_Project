const sequelize= require("../config/dbConfig")

const {DataTypes}=require("sequelize")

const Answer=(sequelize,DataTypes)=>{
const answer= sequelize.define("answer",{
    answerText:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    answerImage:{
        type:DataTypes.STRING,
    },
    likes:{
      type:DataTypes.INTEGER  
    }
})
return answer
}

module.exports=Answer