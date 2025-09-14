const mongoose = require("mongoose")

const db = process.env.MONGO_URL;
mongoose.connect(db, {
    useUnifiedTopology:true,
    useNewUrlParser:true
    
})
.then( () => (console.log("Mongo DB connected successfully")))
.catch( (error) => (console.log("Error while connecting DB",error)))