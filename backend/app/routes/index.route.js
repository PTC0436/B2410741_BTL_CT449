const express = require("express");
const nhaXuatBanRouter = require("./nhaXuatBan.route");
const nhanVienRouter = require("./nhanVien.route");
const docGiaRouter = require("./docGia.route");
const sachRouter = require("./sach.route");

const router = express.Router();

router.use("/nha-xuat-ban", nhaXuatBanRouter);
router.use("/nhan-vien", nhanVienRouter);
router.use("/doc-gia", docGiaRouter);
router.use("/sach", sachRouter);

module.exports = router;
