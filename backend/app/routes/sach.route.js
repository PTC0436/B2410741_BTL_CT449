const express = require("express");
const sach = require("../controllers/sach.controller");

const router = express.Router();

router
  .route("/")
  .get(sach.findAll)
  .post(sach.create)
  .delete(sach.hardDeleteAll);

router.route("/:id").get(sach.findOne).put(sach.update).delete(sach.hardDelete);

module.exports = router;
