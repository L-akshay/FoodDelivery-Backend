require('dotenv').config()
const mongoose=require('mongoose')
const Restaurant=require('../models/Restaurant.model.js')
const seedData=[
  {
    name:"The chinese hut",
    city:"Delhi", 
    cuisine:"chinese",
    rating:4.5,
    isOpen:true
  },
  {
    name:"The italian hut",
    city:"Navi mUMBAI",
    cuisine:"Italian",
    rating:4.5,
    isOpen:true
  }
  ,{
    name:"Mexican Hut",
    city:"Noida",
    cuisine:"Mexican",
    rating:0.2,
    isOpen:false
  },
  {
    name:"The ringa guard",
    city:"Pune",
    cuisine:"Indian",
    rating:0.5,
    isOpen:true
  }  
]
const seedDb=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to DB")
    await Restaurant.insertMany(seedData)
    console.log("Seeded successfully")

    process.exit()

  }
 catch(error){
  console.log("Seed failed:", error.message)
  process.exit(1)
}


}

seedDb()
