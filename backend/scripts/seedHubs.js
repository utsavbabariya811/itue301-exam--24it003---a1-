
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Hub = require("../models/Hub");

const hubs = [
  {
    name: "Ahmedabad Central Hub",
    city: "Ahmedabad",
    pincode: "380001",
    isOperational: true
  },
  {
    name: "Vadodara Delivery Hub",
    city: "Vadodara",
    pincode: "390001",
    isOperational: true
  },
  {
    name: "Surat Regional Hub",
    city: "Surat",
    pincode: "395003",
    isOperational: false
  }
];

const seedHubs = async () => {
  try {
    await connectDB();

    for (const hub of hubs) {
      await Hub.findOneAndUpdate(
        {
          name: hub.name,
          city: hub.city
        },
        hub,
        {
          upsert: true,
          new: true,
          runValidators: true
        }
      );
    }

    console.log("Three hubs seeded successfully");

    const allHubs = await Hub.find();

    console.log(allHubs);

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error("Hub seeding failed:", error.message);

    await mongoose.connection.close();
    process.exit(1);
  }
};

seedHubs();
