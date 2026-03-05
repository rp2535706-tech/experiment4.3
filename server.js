const express = require("express");

const app = express();
app.use(express.json());

const TOTAL_SEATS = 5;

// store seats in memory
let seats = {};

for (let i = 1; i <= TOTAL_SEATS; i++) {
  seats[i] = "available";
}

// check seats
app.get("/seats", (req, res) => {

  let result = [];

  for (let i = 1; i <= TOTAL_SEATS; i++) {
    result.push({ seat: i, status: seats[i] });
  }

  res.json(result);
});

// book seat
app.post("/book/:id", (req, res) => {

  const seat = req.params.id;

  if (seats[seat] === "booked") {
    return res.send("Seat already booked");
  }

  seats[seat] = "booked";

  res.send(`Seat ${seat} booked`);
});

app.listen(3000, () => {
  console.log("Ticket server running on port 3000");
});