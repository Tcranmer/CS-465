const express = require("express");
const router = express.Router();

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// GET Method routes tripsList
router.route("/trips").get(tripsController.tripsList);

// GET Method routes tripsFindByCode - requires parameter
// PUT Method routes tripsUpdateTrip - requires parameter
router.route('/trips/:tripCode')
      .get(tripsController.tripsFindByCode)
      .put(tripsController.tripsUpdateTrip);

// POST method for adding trips
router.route('/trips').post(tripsController.tripsAddTrip);

module.exports = router;