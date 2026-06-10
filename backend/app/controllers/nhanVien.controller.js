const MongoDB = require("../utils/mongodb.util");
const NhanVienService = require("../services/nhanVien.service");
const ApiError = require("../api-error");

module.exports.create = async (req, res, next) => {
  if (!req.body?.hoTenNV) {
    return next(new ApiError(404, "HotenNV cannot be empty"));
  }

  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const document = await nhanVienService.create(req.body);
    return res.send(document);
  } catch (error) {
    console.log(error);
    return next(new ApiError(500, "An error occurred while creating the NV"));
  }
};

module.exports.findAll = async (req, res, next) => {
  let documents = [];

  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const { name } = req.query;

    if (name) {
      documents = await nhanVienService.findByName(name);
    } else {
      documents = await nhanVienService.find({});
    }
  } catch (error) {
    return next(new ApiError(500, "An error occurred while creating the NV"));
  }

  return res.send(documents);
};

module.exports.findOne = async (req, res, next) => {
  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const document = await nhanVienService.findById(req.params.id);

    if (!document) {
      return next(new ApiError(404, "NV not found"));
    }

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error retrieving NV with id = ${req.params.id}`),
    );
  }
};

module.exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length == 0) {
    return next(new ApiError(404, "Data to update cannot be empty"));
  }

  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const document = await nhanVienService.update(req.params.id, req.body);

    if (!document) return next(new ApiError(404, "NV not found"));

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error updating NV with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDelete = async (req, res, next) => {
  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const document = await nhanVienService.hardDelete(req.params.id);

    if (!document) return next(new ApiError(404, "NV not found"));

    return res.send({ message: "NV was deleted successfully" });
  } catch (error) {
    return next(
      new ApiError(500, `Could not delete NV with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDeleteAll = async (req, res, next) => {
  try {
    const nhanVienService = new NhanVienService(MongoDB.client);
    const deleteCount = await nhanVienService.hardDeleteAll();

    return res.send({
      message: `${deleteCount} NVs were deleted successfully`,
    });
  } catch (error) {
    return next(new ApiError(500, "An error occurred while removing all NVs"));
  }
};
