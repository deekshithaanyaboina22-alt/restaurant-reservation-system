const express = require("express");

const router = express.Router();

const { seedAdmin } = require("../controllers/adminController");

router.post("/seed", seedAdmin);

module.exports = router;