const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

const {
  createReservation,
  getMyReservations,
  cancelReservation,
  getAllReservations,
  getReservationsByDate,
  updateReservation,
} = require("../controllers/reservationController");

router.post("/",protect,authorize("customer"),createReservation);

router.get( "/my", protect, authorize("customer"), getMyReservations);

router.put("/cancel/:id",protect,authorize("customer"), cancelReservation);

router.get("/",protect,authorize("admin"),getAllReservations);

router.get("/date/:date",protect,authorize("admin"),getReservationsByDate);

router.put("/update/:id",protect,authorize("admin"),updateReservation);



module.exports = router;