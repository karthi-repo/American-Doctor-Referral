const express = require('express');
const app = express();
const PORT = 7777;

const drRoutes = require('./routes/primaryRoute');

app.use(express.json());
app.use('/api', drRoutes);


app.listen(PORT, () => {
    console.log("SERVER IS RUNNING ..........");
});