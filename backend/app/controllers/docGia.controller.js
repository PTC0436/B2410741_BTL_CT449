const MongoDB = require("../utils/mongodb.util");
const DocGiaService = require("../services/docGia.service");
const ApiError = require("../api-error");

module.exports.create = async (req, res, next) => {
  if (!req.body?.hoLot || !req.body?.ten) {
    return next(new ApiError(404, "HoLot and Ten cannot be empty"));
  }

  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const document = await docGiaService.create(req.body);
    return res.send(document);
  } catch (error) {
    console.log(error);
    return next(new ApiError(500, "An error occurred while creating the DG"));
  }
};

module.exports.findAll = async (req, res, next) => {
  let documents = [];

  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const { name } = req.query;

    if (name) {
      documents = await docGiaService.findByName(name);
    } else {
      documents = await docGiaService.find({});
    }
  } catch (error) {
    return next(new ApiError(500, "An error occurred while creating the DG"));
  }

  return res.send(documents);
};

module.exports.findOne = async (req, res, next) => {
  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const document = await docGiaService.findById(req.params.id);

    if (!document) {
      return next(new ApiError(404, "DG not found"));
    }

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error retrieving DG with id = ${req.params.id}`),
    );
  }
};

module.exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length == 0) {
    return next(new ApiError(404, "Data to update cannot be empty"));
  }

  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const document = await docGiaService.update(req.params.id, req.body);

    if (!document) return next(new ApiError(404, "DG not found"));

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error updating DG with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDelete = async (req, res, next) => {
  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const document = await docGiaService.hardDelete(req.params.id);

    if (!document) return next(new ApiError(404, "DG not found"));

    return res.send({ message: "DG was deleted successfully" });
  } catch (error) {
    return next(
      new ApiError(500, `Could not delete DG with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDeleteAll = async (req, res, next) => {
  try {
    const docGiaService = new DocGiaService(MongoDB.client);
    const deleteCount = await docGiaService.hardDeleteAll();

    return res.send({
      message: `${deleteCount} DGs were deleted successfully`,
    });
  } catch (error) {
    return next(new ApiError(500, "An error occurred while removing all DGs"));
  }
};
