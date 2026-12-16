// import
const express = require("express")
const app = express();

// port
const port = 5000;

app.use(express.json())


// route
app.get("/", (req, res)=>{
    res.send("I am alive!")
})

app.get("/contact", (req, res)=>{
    // console.log(req.query.name)

    let userName = req.query.name
    let userAge = req.query.age
    let userEmail = req.query.email
    res.json({message: "welcome", name : userName, age: userAge, email: userEmail})
})

app.post("/admin", (req, res)=>{
    console.log(req.body)

    res.json({message: "welcome admin"})
})


// start server
app.listen(port, ()=>console.log("server is running on port 80"))