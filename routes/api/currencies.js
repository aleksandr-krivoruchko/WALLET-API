const express = require("express");
const { ctrlWrapper } = require("../../middlewares");
const getCurrencies = require("../../controllers/currencies/getCurrencies");

const router = express.Router();

router.get("/", ctrlWrapper(getCurrencies));

module.exports = router;
