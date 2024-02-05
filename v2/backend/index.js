require('dotenv').config();
const express = require('express');
const cors = require('cors');

const bodyParser = require('body-parser');
const sheetRoute = require('./routes/routes');
const emailRoute = require('./routes/email');
const matrixRouter = require('./routes/matrixRoutes');

const app = express();
const PORT = process.env.PORT || 5002;

app.use(bodyParser.json());
app.use(cors());

app.use("/api/sheets", sheetRoute);
app.use("/api/emails", emailRoute );
app.use("/api/matrix", matrixRouter );

app.get('/', (req, res) => {
    res.send("Allotrix");
});

app.listen(PORT, () => {
    console.log("App listening at port", PORT);
});
