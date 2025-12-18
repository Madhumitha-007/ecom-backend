const express = require("express");
const ProductRoute = require("./routes/productRoute") 
const dotenv = require("dotenv");
const connectdb = require("./config/db"); 
const cors = require("cors");

dotenv.config();
connectdb(); 
const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", ProductRoute);
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});