const fs = require('fs');
const path = require('path');
const express = require('express');

const file = 'artists.json';
const dataPath = path.join(__dirname, '../data', file);
const jsonData = fs.readFileSync(dataPath, 'utf8');
const artists = JSON.parse(jsonData);

const router = express.Router();

// /api/artists
router.get('/artists', (req, resp) => {
    resp.json(artists);
});

// /api/artists/country
router.get('/artists/:country', (req, resp) => {
    const country = req.params.country;
    const filteredArtists = artists.filter(artist => artist.Nationality === country);

    if (filteredArtists.length > 0) {
        resp.json(filteredArtists);
    } else {
        resp.status(404).json({ error: 'No artists found for the specified country' });
    }
});

module.exports = router;