//Route Level Middleware................
//=======MIDDLEWARE FUNCTION========================================================
import express from "express";
import routerIndex from "./Routes/index.js";
import adminRouter from "./Routes/admin.js";
const app = express();

//Route level Middleware.
app.use("/admin", adminRouter);
app.use("/", routerIndex);
app.listen(3000);
console.log("server invoked at port http://localhost:3000");