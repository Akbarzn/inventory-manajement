const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const adminAuthorization = require("./middleware/adminAuthorization");

const app = express();

app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send("hello world");
});
const itemController = require("./item/item.controller");
const authController = require("./auth/auth.controller");
const userController = require("./user/user.controller");
const materialController = require("./material/auth.controller");
const transactionController = require("./transaction/transaction.controller");

app.use("/api/users", adminAuthorization, userController);
app.use("/api/items", adminAuthorization, itemController);
app.use("/api/transactions", transactionController);
app.use("/api/auth", authController);
app.use("/material", materialController);

module.exports = app;
