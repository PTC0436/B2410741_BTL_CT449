const express = require("express");
const docGia = require("../controllers/docGia.controller");

const router = express.Router();

router
  .route("/")
  .get(docGia.findAll)
  .post(docGia.create)
  .delete(docGia.hardDeleteAll);

router
  .route("/:id")
  .get(docGia.findOne)
  .put(docGia.update)
  .delete(docGia.hardDelete);

module.exports = router;
