const express = require("express")
require("dotenv").config()
const cors = require("cors")
const PORT = 3000 || 3001
const app = express()
const userRoutes = require("./routes/router")
app.use(express.json())
require("./db/db")
app.use(cors({
    origin:"http://localhost:5173",
    methods:"GET,PUT,DELETE,POST",
    credentials:true
}))

app.use("/api/auth",userRoutes)

app.get("/", (res,req) => {
    res.status(200).json("Server is started")
})

app.listen(PORT, () => {
    console.log(`Server is started at port no ${PORT}`)
})