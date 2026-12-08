
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", async (data) => {
  try {
    const timestamp = () => new Date().toISOString();

    console.log(`[NOTIFY] start | ${timestamp()} | ${data.trackingId}`);

    // Simulate SMS notification taking 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done | ${timestamp()} | SMS sent to ${data.email} | ${data.trackingId}`
    );
  } catch (error) {
    console.error("[NOTIFY] Listener error:", error.message);
  }
});

console.log("Parcel notification listener registered");
