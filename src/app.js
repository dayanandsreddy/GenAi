const express = require("express");
const authrouter = require("./routes/auth.routes");

const cookieparser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieparser());

/* require all the routes here*/

/* using all the routes here*/
app.use("/api/auth", authrouter);

module.exports = app;
