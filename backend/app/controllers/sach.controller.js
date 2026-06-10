const MongoDB = require("../utils/mongodb.util");
const SachService = require("../services/sach.service");
const ApiError = require("../api-error");

module.exports.create = async (req, res, next) => {
  try {
    const sachService = new SachService(MongoDB.client);
    const document = await sachService.create(req.body);
    return res.send(document);
  } catch (error) {
    console.log(error);
    return next(new ApiError(500, "An error occurred while creating the SACH"));
  }
};

module.exports.findAll = async (req, res, next) => {
  let documents = [];

  try {
    const sachService = new SachService(MongoDB.client);
    const { name } = req.query;

    if (name) {
      documents = await sachService.findByName(name);
    } else {
      documents = await sachService.find({});
    }
  } catch (error) {
    return next(new ApiError(500, "An error occurred while creating the SACH"));
  }

  return res.send(documents);
};

module.exports.findOne = async (req, res, next) => {
  try {
    const sachService = new SachService(MongoDB.client);
    const document = await sachService.findById(req.params.id);

    if (!document) {
      return next(new ApiError(404, "SACH not found"));
    }

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error retrieving SACH with id = ${req.params.id}`),
    );
  }
};

module.exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length == 0) {
    return next(new ApiError(404, "Data to update cannot be empty"));
  }

  try {
    const sachService = new SachService(MongoDB.client);
    const document = await sachService.update(req.params.id, req.body);

    if (!document) return next(new ApiError(404, "SACH not found"));

    return res.send(document);
  } catch (error) {
    return next(
      new ApiError(500, `Error updating SACH with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDelete = async (req, res, next) => {
  try {
    const sachService = new SachService(MongoDB.client);
    const document = await sachService.hardDelete(req.params.id);

    if (!document) return next(new ApiError(404, "SACH not found"));

    return res.send({ message: "SACH was deleted successfully" });
  } catch (error) {
    return next(
      new ApiError(500, `Could not delete SACH with id = ${req.params.id}`),
    );
  }
};

module.exports.hardDeleteAll = async (req, res, next) => {
  try {
    const sachService = new SachService(MongoDB.client);
    const deleteCount = await sachService.hardDeleteAll();

    return res.send({
      message: `${deleteCount} SACHs were deleted successfully`,
    });
  } catch (error) {
    return next(
      new ApiError(500, "An error occurred while removing all SACHs"),
    );
  }
};
