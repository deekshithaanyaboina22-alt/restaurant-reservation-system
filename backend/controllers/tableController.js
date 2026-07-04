const Table = require("../models/Table");

// Seed Restaurant Tables
const seedTables = async (req, res) => {
  try {
    const existingTables = await Table.countDocuments();

    if (existingTables > 0) {
      return res.status(400).json({
        message: "Tables already exist",
      });
    }

    const tables = [
      { tableNumber: 1, capacity: 2 },
      { tableNumber: 2, capacity: 2 },
      { tableNumber: 3, capacity: 4 },
      { tableNumber: 4, capacity: 4 },
      { tableNumber: 5, capacity: 6 },
      { tableNumber: 6, capacity: 8 },
    ];

    await Table.insertMany(tables);

    res.status(201).json({
      message: "Restaurant tables created successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Tables
const getTables = async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 });

    res.status(200).json(tables);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  seedTables,
  getTables,
};