const express = require('express')

const app = express()

const port = 8080

// app.get("/", (req, res)=>{
//   res.json({"status" : "hiii"});
// })

app.use(express.static("frontend"))

app.listen(port, function (){
  console.log("my app is running at http://localhost:"+port)
})