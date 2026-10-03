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


module.exports = {
    tripsList,
    tripsFindByCode
};
