const express = require("express");

const path = require("path");
const app = express();




app.set("view engine", "ejs ") // we does not have to require the ejs 
    // because it internally  required by the express 
const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views")); // general path so that 
// we can response fromm outside of the directory /folder


app.get("/", (req, res) => {
    res.render("home.ejs");
})

app.get("/hello", (req, res) => {
    res.send("hello guyzz");
})



//passing the data to EJS
app.get("/rolldice", (req, res) => {

    let diceval = Math.floor(Math.random() * 6) + 1; // like datbse

    res.render("rolldice.ejs", { num: diceval }); // generally we take the key 
    // and value pair value same
})




app.listen(port, () => {
    console.log(`listenning  on the port `)
});



///Activity  for username of insta


// app.get("/ig/:username", (req, res) => {

//     const followers = ["adam", "harshit", "mayank", "abhishek", 'gutam'];

//     let {
//         username
//     } = req.params;


//     res.render("instagram.ejs", { username, followers });
// });






//## instgram page with  ejs



app.get("/ig/:username", (req, res) => {
    let { username } = req.params;



    const instadata = require("./data.json");
    const data = instadata[username];

    console.log(data);
    res.render("instagram.ejs", { data });



});