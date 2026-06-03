const express = require("express")

const app = express();
const port = 5000;
app.use(express.json());



app.get("/", (req , res)=>{
    res.send("Server Running Successfully")
})

app.get("/welcome", (req , res) =>{
    res.send("Welcome to Express Learning")
})
app.get("/student", (req , res)=>{
    res.json(
        {

  name: "John",

  course: "MERN Stack",

  batch: 13

}
    )
})

app.get("/search", (req, res)=>{
   res.json( req.query)
})



app.post("/register", (req, res)=>{
    res.json(req.body)
})

app.post("/product", (req, res) => {
  res.json(req.query);
});

app.post("/login", (req, res) => {
  const username = req.headers.username;
  const password = req.headers.password;

  res.json({
    username,
    password
  });
});


app.listen(port , ()=>{
    console.log("Server is running!")
})