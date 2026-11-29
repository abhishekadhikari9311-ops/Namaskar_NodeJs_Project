const {DataTypes}= require("sequelize")
const sequelize=require("../config/dbConfig")

const Blog=async(sequelize,DataTypes)=>{
    let blog=await sequelize.define("blog",{
        blogName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        blogTitle:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        blogDescription:{
            type:DataTypes.TEXT,
            allowNull:false
        }
    })
    return blog
}
module.exports=Blog