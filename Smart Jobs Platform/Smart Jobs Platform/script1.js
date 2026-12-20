require("dotenv").config()

const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// routes
app.use("/api/auth", require("./routes/auth"))
app.use("/api/jobs", require("./routes/jobs"))
app.use("/api/users", require("./routes/user"))
app.use("/api/recruiter", require("./routes/recruiter"))
app.use("/api/assessments", require("./routes/assessments"))
app.use("/api/notifications", require("./routes/notifications"))

app.get("/", (req,res)=>{
  res.send("Hexinone API running 🚀")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`)
})