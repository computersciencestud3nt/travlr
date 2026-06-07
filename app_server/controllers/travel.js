const apiOptions = {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

const server = 'http://localhost:3000';
const path = '/api/trips';
const apiEndpoint = server + path;

/* GET travel view */
const travel = async (req, res) => {
    fetch(apiEndpoint, apiOptions)
        .then(res => res.json())
        .then(json => {
            let message = null;

            if (!(json instanceof Array)) {
                message = 'API lookup error';
                json = [];
            } else if (!json.length) {
                message = 'No trips exist in our database!';
            }

            res.render('travel', {
                title: 'Travlr Getaways',
                trips: json,
                message
            });
        })
        .catch(err => res.status(500).send(err.message));
};

module.exports = {
    travel
};