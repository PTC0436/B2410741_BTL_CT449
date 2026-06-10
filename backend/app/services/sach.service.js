const { ObjectId } = require("mongodb");
const slugify = require("slugify");

class SachService {
  constructor(client) {
    this.Sach = client.db().collection("sach");
  }

  extractSachData(payload) {
    const sach = {
      tenSach: payload.tenSach,
      donGia: payload.donGia,
      soQuyen: payload.soQuyen,
      namXuatBan: payload.namXuatBan,
      maNXB: payload.maNXB,
      tacGia: payload.tacGia,
      slug: slugify(payload.tenSach, {
        lower: true,
        locale: "vi",
      }),
    };

    Object.keys(sach).forEach(
      (key) => sach[key] === undefined && delete sach[key],
    );

    return sach;
  }

  async create(payload) {
    const sach = this.extractSachData(payload);
    const date = new Date();

    const result = await this.Sach.findOneAndUpdate(
      sach,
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
    const cursor = await this.Sach.find(filter);
    return await cursor.toArray();
  }

  async findByName(name) {
    return await this.find({
      hoTenNV: { $regex: new RegExp(name), $options: "i" },
    });
  }

  async findById(id) {
    return await this.Sach.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const update = this.extractSachData(payload);

    const result = await this.Sach.findOneAndUpdate(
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
    return await this.Sach.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async hardDeleteAll() {
    const result = await this.Sach.deleteMany({});
    return result.deletedCount;
  }
}

module.exports = SachService;
