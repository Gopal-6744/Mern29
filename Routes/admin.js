import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("<h1>/ or /home Url Invoked, admin panel </h1>");
});
router.get("/cpadmin", (req, res) => {
    res.send("<h1>cpadmin url Invoked, admin panel</h1>");
});
router.get("/epadmin", (req, res) => {
    res.send("<h1>epadmin url Invoked, admin panel</h1>");
});
router.get("/manageusers", (req, res) => {
    res.send("<h1>manageuser url Invoked, admin panel</h1>");
});
router.get("/login", (req, res) => {
    res.send("<h1>login url Invoked, visitors panel</h1>");
});

export default router;