const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

// Create Reservation
const createReservation = async (req, res) => {
  try {

    // 1. Read Request
   const {
  table,
  reservationDate,
  timeSlot,
  guests,
} = req.body;

const customer = req.user.id;

    // 2. Check Table Exists
    const selectedTable = await Table.findById(table);

    if (!selectedTable) {
      return res.status(404).json({
        message: "Table not found",
      });
    }

    // 3. Capacity Validation
    if (guests > selectedTable.capacity) {
      return res.status(400).json({
        message: "Table capacity exceeded",
      });
    }

    // 4. Double Booking Check
    const existingReservation = await Reservation.findOne({
      table,
      reservationDate,
      timeSlot,
      status: "Booked",
    });

    if (existingReservation) {
      return res.status(400).json({
        message: "Table already booked for this time slot",
      });
    }

    // 5. Create Reservation
    const reservation = await Reservation.create({
      customer,
      table,
      reservationDate,
      timeSlot,
      guests,
    });

    res.status(201).json({
      message: "Reservation created successfully",
      reservation,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get My Reservations
const getMyReservations = async (req, res) => {
  try {

    const customer = req.user.id;

    const reservations = await Reservation.find({ customer })
      .populate("table", "tableNumber capacity")
      .sort({ reservationDate: 1 });

    res.status(200).json(reservations);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Cancel Reservation
const cancelReservation = async (req, res) => {
  try {

    const { id } = req.params;

const reservation = await Reservation.findById(id);

if (!reservation) {
  return res.status(404).json({
    message: "Reservation not found",
  });
}

// Check if already cancelled
if (reservation.status === "Cancelled") {
  return res.status(400).json({
    message: "Reservation is already cancelled",
  });
}

reservation.status = "Cancelled";

await reservation.save();

    res.status(200).json({
      message: "Reservation cancelled successfully",
      reservation,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Get All Reservations
const getAllReservations = async (req, res) => {
  try {

    const reservations = await Reservation.find()
      .populate("customer", "name email")
      .populate("table", "tableNumber capacity")
      .sort({ createdAt: -1 });

    res.status(200).json(reservations);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Filter Reservations by Date
const getReservationsByDate = async (req, res) => {
  try {

    const { date } = req.params;

    const reservations = await Reservation.find({
      reservationDate: date,
    })
      .populate("customer", "name email")
      .populate("table", "tableNumber capacity");

    res.status(200).json(reservations);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Update Reservation
const updateReservation = async (req, res) => {
  try {

    const { id } = req.params;

    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
      });
    }

    reservation.reservationDate =
      req.body.reservationDate || reservation.reservationDate;

    reservation.timeSlot =
      req.body.timeSlot || reservation.timeSlot;

    reservation.guests =
      req.body.guests || reservation.guests;

    await reservation.save();

    res.status(200).json({
      message: "Reservation updated successfully",
      reservation,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  createReservation,
  getMyReservations,
  cancelReservation,
  getAllReservations,
  getReservationsByDate,
  updateReservation,
};