const express = require('express');
const app = express();

const paintingsRouter = require('./routes/paintings');
const artistsRouter = require('./routes/artists');
const galleriesRouter = require('./routes/galleries');

app.use('/api', paintingsRouter);
app.use('/api', artistsRouter);
app.use('/api', galleriesRouter);

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});