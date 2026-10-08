const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register Model
const Model = mongoose.model('trips');

//GET: /trips - lists all trips
// Regardless of outcome, response must include HTML status code
// and JSON message to client
const tripsList = async(req, res) => {
    try {
        const trips = await Model.find({}).exec();
        
        if (!trips || trips.length === 0) {
            return res
                .status(404)
                .json({ message: "No trips found in the database" });
        }
        
        return res
            .status(200)
            .json(trips);
            
    } catch (err) {
        return res
            .status(500)
            .json({ message: "Error retrieving trips list", error: err.message });
    }
};


//GET: /trips/:tripCode - lists a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to client
const tripsFindByCode = async(req, res) => {
    try {
        const q = await Model
            .find({ 'code' : req.params.tripCode }) // Return single record
            .exec();

        // Check if the query returned an empty array or null
        if (!q || q.length === 0) { 
            return res
                .status(404)
                .json({ message: `Trip with code '${req.params.tripCode}' not found` });
        } else { 
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        return res
            .status(500)
            .json({ message: "Error executing trip search", error: err.message });
    }
};

// POST: /trips - adds a new trip
// Regardless of outcome, response must include HTML status code
// and JSON message to client
const tripsAddTrip = async(req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
        description2: req.body.description2
    });

    const q = await newTrip.save();

    if (!q) { // database returned no data
        return res
            .status(400)
            .json(err);
    } else { // database returned data
        return res
            .status(201)
            .json(q);
    }

};

// PUT: /trips/:tripCode - Add a new trip or update an existing trip
// Regardless of outcome, response must include HTML status code
// and JSON message to client
const tripsUpdateTrip = async(req, res) => {

    //Message logging for debugging
    //console.log(req.params);
    //console.log(req.body);
    const q = await Model
        .findOneAndUpdate(
            { 'code' : req.params.tripCode }, // find trip by code
            { 
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description,
                description2: req.body.description2
            }
        )
        .exec();

    if (!q) { // database returned no data
        return res
            .status(400)
            .json(err);
    } else { // database returned data
        return res
            .status(201)
            .json(q);
    }

    // Uncomment the following for results on the console
    // console.log(q);
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};
