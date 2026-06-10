const MongoDB = require("../utils/mongodb.util");
const NhaXuatBanService = require("../services/nhaXuatBan.service");
const ApiError = require("../api-error");

module.exports.create = async (req, res, next) => {
  if (!req.body?.tenNXB) {
    return next(new ApiError(404, "TenNXB cannot be empty"));
  }

  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const document = await nhaXuatBanService.create(req.body);
    return res.send(document);
  } catch (error) {
    console.log(error);
    return next(new ApiError(500, "An error occurred while creating the NXB"));
  }
};

module.exports.findAll = async (req, res, next) => {
  let documents = [];

  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const { name } = req.query;

    if (name) {
      documents = await nhaXuatBanService.findByName(name);
    } else {
      documents = await nhaXuatBanService.find({});
    }
  } catch (error) {
    return next(new ApiError(500, "An error occurred while creating the NXB"));
  }

  return res.send(documents);
};

module.exports.findOne = async (req, res, next) => {
  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const document = await nhaXuatBanService.findById(req.params.id);

    if (!document) {
      return next(new ApiError(404, "NXB not found"));
    }

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error retrieving NXB with id = ${req.params.id}`),
    );
  }
};

module.exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length == 0) {
    return next(new ApiError(404, "Data to update cannot be empty"));
  }

  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const document = await nhaXuatBanService.update(req.params.id, req.body);

    if (!document) return next(new ApiError(404, "NXB not found"));

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error updating NXB with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDelete = async (req, res, next) => {
  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const document = await nhaXuatBanService.hardDelete(req.params.id);

    if (!document) return next(new ApiError(404, "NXB not found"));

    return res.send({ message: "NXB was deleted successfully" });
  } catch (error) {
    return next(
      new ApiError(500, `Could not delete NXB with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDeleteAll = async (req, res, next) => {
  try {
    const nhaXuatBanService = new NhaXuatBanService(MongoDB.client);
    const deleteCount = await nhaXuatBanService.hardDeleteAll();

    return res.send({
      message: `${deleteCount} NXBs were deleted successfully`,
    });
  } catch (error) {
    return next(new ApiError(500, "An error occurred while removing all NXBs"));
  }
};
