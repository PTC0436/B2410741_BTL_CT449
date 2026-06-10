const express = require("express");
const nhaXuatBan = require("../controllers/nhaXuatBan.controller");

const router = express.Router();

router
  .route("/")
  .get(nhaXuatBan.findAll)
  .post(nhaXuatBan.create)
  .delete(nhaXuatBan.hardDeleteAll);

// router.route("/favorite").get(nhaXuatBan.findAllFavorite);

router
  .route("/:id")
  .get(nhaXuatBan.findOne)
  .put(nhaXuatBan.update)
  .delete(nhaXuatBan.hardDelete);

module.exports = router;
