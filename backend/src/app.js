console.log("C'EST PARTI");

const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Rabbit est existant');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur marche sur porte ${PORT}`);
});