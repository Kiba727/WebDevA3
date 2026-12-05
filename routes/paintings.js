const fs = require('fs');
const path = require('path');
const express = require('express');

const file = 'paintings-nested.json';
const dataPath = path.join(__dirname, '../data', file);
const jsonData = fs.readFileSync(dataPath, 'utf8');
const paintings = JSON.parse(jsonData);

const router = express.Router();

// /api/paintings
router.get('/paintings', (req, resp) => {
    resp.json(paintings);
});

// /api/painting/id
router.get('/painting/:id', (req, resp) => {
    const paintingId = Number((req.params.id));
    const painting = paintings.find(p => Number(p.paintingID) === paintingId);

    if (painting) {
        resp.json(painting);
    } else {
        resp.status(404).json({ error: 'Painting not found' });
    }
});

// /api/painting/gallery/id
router.get('/painting/gallery/:id', (req, resp) => {
    const galleryId = Number(req.params.id);
    const filteredPaintings = paintings.filter(p => Number(p.gallery?.galleryID) === galleryId);

    if (filteredPaintings.length > 0) {
        resp.json(filteredPaintings);
    } else {
        resp.status(404).json({ error: 'No paintings found for the specified gallery ID' });
    }
});

// /api/painting/artist/id
router.get('/painting/artist/:id', (req, resp) => {
    const artistId = Number(req.params.id);
    const filteredPaintings = paintings.filter(p => Number(p.artist.artistID) === artistId);
    if (filteredPaintings.length > 0) {
        resp.json(filteredPaintings);
    } else {
        resp.status(404).json({ error: 'No paintings found for this ID' });
    }
});

// /api/painting/year/min/max
router.get('/painting/year/:min/:max', (req, resp) => {
    const minYear = Number(req.params.min);
    const maxYear = Number(req.params.max);
    const filteredPaintings = paintings.filter(p => p.yearOfWork >= minYear && p.yearOfWork <= maxYear);
    if (filteredPaintings.length > 0) {
        resp.json(filteredPaintings);
    } else {
        resp.status(404).json({ error: 'No paintings found for the specified year range' });
    }
});

// /api/painting/title/text 
router.get('/painting/title/:text', (req, resp) => {
    const text = req.params.text.toLowerCase();
    const filteredPaintings = paintings.filter(p => p.title.toLowerCase().includes(text));
    if (filteredPaintings.length > 0) {
        resp.json(filteredPaintings);
    } else {
        resp.status(404).json({ error: 'No paintings found containing the specified text in the title' });
    }
});

// /api/painting/color/:name
router.get('/painting/color/:name', (req, resp) => {
    const colorName = req.params.name.toLowerCase();
    const matches = paintings.filter((painting) => {
        const colors = painting.details?.annotation?.dominantColors || [];
        return colors.find((color) => color.name?.toLowerCase() === colorName);
    });

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.status(404).json({ error: 'No paintings found containing the specified color' });
    }
});

module.exports = router;