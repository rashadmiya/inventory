const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");


const app = express();

app.use(helmet());

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
);

app.use(express.json());
app.use(morgan("dev"));

const healthRoutes = require("./routes/health.routes");
const productRoutes = require("./routes/product.routes");

app.use("/api/products", productRoutes);
app.use("/api/health", healthRoutes);


module.exports = app;