/* GET Homepage */
const index = (req, res) => {
    res.render('index', { title: 'Travlr Getaways - Main Page', current_index: true, layout: 'layouts/layout' });
};

module.exports = {
    index
};