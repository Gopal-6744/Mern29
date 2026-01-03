import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("<h1>/ or /home Url Invoked, Visitor panel </h1>");
});
router.get("/about", (req, res) => {
    res.send("<h1>about url Invoked, visitors panel</h1>");
});
router.get("/contact", (req, res) => {
    res.send("<h1>contact url Invoked, visitors panel</h1>");
});
router.get("/service", (req, res) => {
    res.send("<h1>service url Invoked, visitors panel</h1>");
});
router.get("/login", (req, res) => {
    res.send("<h1>login url Invoked, visitors panel</h1>");
});

export default router;