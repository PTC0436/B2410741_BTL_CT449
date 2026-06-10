const { ObjectId } = require("mongodb");

class NhaXuatBanService {
  constructor(client) {
    this.NhaXuatBan = client.db().collection("nhaxuatban");
  }

  extractNhaXuatBanData(payload) {
    const nhaXuatBan = {
      tenNXB: payload.tenNXB,
      diaChi: payload.diaChi,
    };

    Object.keys(nhaXuatBan).forEach(
      (key) => nhaXuatBan[key] === undefined && delete nhaXuatBan[key],
    );

    return nhaXuatBan;
  }

  async create(payload) {
    const nhaXuatBan = this.extractNhaXuatBanData(payload);
    const date = new Date();

    const result = await this.NhaXuatBan.findOneAndUpdate(
      nhaXuatBan,
      {
        $setOnInsert: {
          createdAt: date,
          updatedAt: date,
        },
      },
      {
        returnDocument: "after",
        upsert: true,
      },
    );

    return result;
  }

  async find(filter) {
    const cursor = await this.NhaXuatBan.find(filter);
    return await cursor.toArray();
  }

  async findByName(name) {
    return await this.find({
      tenNXB: { $regex: new RegExp(name), $options: "i" },
    });
  }

  async findById(id) {
    return await this.NhaXuatBan.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const update = this.extractNhaXuatBanData(payload);

    const result = await this.NhaXuatBan.findOneAndUpdate(
      filter,
      {
        $set: {
          ...update,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" },
    );

    return result;
  }

  async hardDelete(id) {
    return await this.NhaXuatBan.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async hardDeleteAll() {
    const result = await this.NhaXuatBan.deleteMany({});
    return result.deletedCount;
  }
}

module.exports = NhaXuatBanService;
