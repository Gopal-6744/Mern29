//Template pages
import express from "express";
import routerIndex from "./Routes/index1.js";
import adminrouter from "./Routes/admin1.js";
const app = express();

//configuration to load template engine & pages
app.set("view engine", "ejs");
app.set("views", "./views");

//Route level Middleware.
app.use(express.static("public"));
app.use("/admin", adminrouter);
app.use("/", routerIndex);
app.listen(3000);
console.log("server invoked at port http://localhost:3000");