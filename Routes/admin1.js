import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.render("adminHome");
});
router.get("/cpadmin", (req, res) => {
    res.render("cpadmin");
});
router.get("/epadmin", (req, res) => {
    res.render("epadmin");
});



export default router;