// import express from "express";

// const app = express();

// const urlRoute = "<h2>Click to redirect !!!</h2><a href='/'>Home</a><br/><br/><a href='/about'>About</a><br/><br/><a href='/contact'>Contact</a><br/><br/><a href='/service'>Service</a><br/><br/><a href='/login'>Login</a><br/><br/>"

// app.get("/", (req, res) => {
//     res.send("<h1>Home page</h1>" + urlRoute);
// })
// app.get("/about", (req, res) => {
//     res.send("<h1>about page</h1>" + urlRoute);
// })
// app.get("/contact", (req, res) => {
//     res.send("<h1>contact url Invoked & method is GET</h1>" + urlRoute);
// })
// app.get("/contact", (req, res) => {
//     res.send("<h1>contact url Invoked & method is POST</h1>" + urlRoute);
// })
// app.get("/contact", (req, res) => {
//     res.send("<h1>contact url Invoked & method is PUT</h1>" + urlRoute);
// })
// app.get("/contact", (req, res) => {
//     res.send("<h1>contact url Invoked & method is DELETE</h1>" + urlRoute);
// })
// app.get("/service", (req, res) => {
//     res.send("<h1>service page</h1>" + urlRoute);
// })
// app.get("/login", (req, res) => {
//     res.send("<h1>login page</h1>" + urlRoute);
// })





// app.listen(3000);
// console.log("server invoked at port http://localhost:3000");

//====================================================================================================================

import express from "express";

const app = express();

const urlRoute = "<h2>Click to redirect !!!</h2><a href='/'>Home</a><br/><br/><a href='/about'>About</a><br/><br/><a href='/contact'>Contact</a><br/><br/><a href='/service'>Service</a><br/><br/><a href='/login'>Login</a><br/><br/>"

app.get("/", (req, res) => {
    res.send("<h1>Home page</h1>");
})
app.get("/about", (req, res) => {
    res.send("<h1>about page</h1>");
})

app.listen(3000);
console.log("server invoked at port http://localhost:3000");