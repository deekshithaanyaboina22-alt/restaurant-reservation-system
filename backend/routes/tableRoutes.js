const express = require("express");

const router = express.Router();

const {
  seedTables,
  getTables,
} = require("../controllers/tableController");

router.post("/seed", seedTables);

router.get("/", getTables);

module.exports = router;