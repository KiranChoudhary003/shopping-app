const express = require("express")
const cors = require("cors")
const router = require("./routes/product")

const connectDB = require("./config/db");

connectDB();

const PORT = process.env.PORT || 8000

const app = express()

app.use(express.static("public"))
app.use(express.json())
app.use(cors())
app.use(router)

app.listen(PORT, (err) => {
    if(err){
        console.log("There is an error")
    } else {
        console.log(`Server is running on PORT : ${PORT}`)
    }
})