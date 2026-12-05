const fs = require('fs');
const path = require('path');
const express = require('express');

const file = 'galleries.json';
const dataPath = path.join(__dirname, '../data', file);
const jsonData = fs.readFileSync(dataPath, 'utf8');
const galleries = JSON.parse(jsonData);

const router = express.Router();

router.get('/galleries', (req, resp) => {
    resp.json(galleries);
});

router.get('/galleries/:country', (req, resp) => {
    const country = req.params.country.toLowerCase();
    const filteredGalleries = galleries.filter(gallery => gallery.GalleryCountry.toLowerCase() === country);
    if (filteredGalleries.length > 0) {
        resp.json(filteredGalleries);
    } else {
        resp.status(404).json({ error: 'No galleries found for the specified country' });
    }
});

module.exports = router;