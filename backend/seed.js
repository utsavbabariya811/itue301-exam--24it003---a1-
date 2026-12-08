
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hub = require("./models/Hub");

// SAMPLE HUB DATA
const hubs = [
  {
    name: "Ahmedabad Central Hub",
    city: "Ahmedabad",
    address: "Ahmedabad, Gujarat",
    phone: "9876543210",
    isActive: true,
  },
  {
    name: "Surat Central Hub",
    city: "Surat",
    address: "Surat, Gujarat",
    phone: "9876543211",
    isActive: true,
  },
  {
    name: "Vadodara Central Hub",
    city: "Vadodara",
    address: "Vadodara, Gujarat",
    phone: "9876543212",
    isActive: false,
  },
];

// SEED DATABASE
const seedDatabase = async () => {
  try {
    await connectDB();

    for (const hub of hubs) {
      await Hub.findOneAndUpdate(
        { city: hub.city },
        { $set: hub },
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );

      console.log(
        `${hub.city} hub inserted/updated`
      );
    }

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
