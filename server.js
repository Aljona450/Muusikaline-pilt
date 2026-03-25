const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// Serveeri staatilisi faile
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server töötab aadressil: http://localhost:${port}`);
    console.log("Pea meeles: vead on osa kunstist!");
});
