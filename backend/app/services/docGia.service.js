const { ObjectId } = require("mongodb");

class DocGiaService {
  constructor(client) {
    this.DocGia = client.db().collection("docgia");
  }

  extractDocGiaData(payload) {
    const docGia = {
      hoLot: payload.hoLot,
      ten: payload.ten,
      ngaySinh: payload.ngaySinh,
      phai: payload.phai,
      diaChi: payload.diaChi,
      dienThoai: payload.dienThoai,
      clientRole_id: payload.clientRole_id,
    };

    Object.keys(docGia).forEach(
      (key) => docGia[key] === undefined && delete docGia[key],
    );

    return docGia;
  }

  async create(payload) {
    const docGia = this.extractDocGiaData(payload);
    const date = new Date();

    const result = await this.DocGia.findOneAndUpdate(
      docGia,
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
    const cursor = await this.DocGia.find(filter);
    return await cursor.toArray();
  }

  async findByName(name) {
    return await this.find({
      hoTenNV: { $regex: new RegExp(name), $options: "i" },
    });
  }

  async findById(id) {
    return await this.DocGia.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const update = this.extractDocGiaData(payload);

    const result = await this.DocGia.findOneAndUpdate(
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
    return await this.DocGia.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async hardDeleteAll() {
    const result = await this.DocGia.deleteMany({});
    return result.deletedCount;
  }
}

module.exports = DocGiaService;
