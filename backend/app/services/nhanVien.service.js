const { ObjectId } = require("mongodb");

class NhanVienService {
  constructor(client) {
    this.NhanVien = client.db().collection("nhanvien");
  }

  extractNhanVienData(payload) {
    const nhanVien = {
      hoTenNV: payload.hoTenNV,
      password: payload.password,
      chucVu: payload.chucVu,
      diaChi: payload.diaChi,
      soDienThoai: payload.soDienThoai,
      adminRole_id: payload.adminRole_id,
    };

    Object.keys(nhanVien).forEach(
      (key) => nhanVien[key] === undefined && delete nhanVien[key],
    );

    return nhanVien;
  }

  async create(payload) {
    const nhanVien = this.extractNhanVienData(payload);
    const date = new Date();

    const result = await this.NhanVien.findOneAndUpdate(
      nhanVien,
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
    const cursor = await this.NhanVien.find(filter);
    return await cursor.toArray();
  }

  async findByName(name) {
    return await this.find({
      hoTenNV: { $regex: new RegExp(name), $options: "i" },
    });
  }

  async findById(id) {
    return await this.NhanVien.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const update = this.extractNhanVienData(payload);

    const result = await this.NhanVien.findOneAndUpdate(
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
    return await this.NhanVien.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async hardDeleteAll() {
    const result = await this.NhanVien.deleteMany({});
    return result.deletedCount;
  }
}

module.exports = NhanVienService;
