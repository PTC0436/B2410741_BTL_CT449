const express = require("express");
const nhanVien = require("../controllers/nhanVien.controller");

const router = express.Router();

router
  .route("/")
  .get(nhanVien.findAll)
  .post(nhanVien.create)
  .delete(nhanVien.hardDeleteAll);

router
  .route("/:id")
  .get(nhanVien.findOne)
  .put(nhanVien.update)
  .delete(nhanVien.hardDelete);

module.exports = router;
