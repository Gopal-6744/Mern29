//=======MIDDLEWARE FUNCTION========================================================
import express from "express";

const app = express();

//Application level Middleware for specific route
// app.use("/about", (req, res, next) => {
//     console.log("App level middleware invoked");
//     next();
// });

// //Application level Middleware for all route.
app.use((req, res, next) => {
    console.log("App level middleware invoked");
    next();
});

app.get("/", (req, res) => {
    res.send("<h1>Home page</h1>");
})
app.get("/about", (req, res) => {
    res.send("<h1>about page</h1>");
})

app.listen(3000);
console.log("server invoked at port http://localhost:3000");