const mongoose=require('mongoose')
const restaurantSchema=new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  city:{
    type:String,
    required:true
  },
  cuisine:{
    type:String,
    required:true
  },
  rating:{
    type:Number
  },
  isOpen:{
    type:Boolean
  }
})

const restaurant=mongoose.model('Restaurant',restaurantSchema)
module.exports=restaurant