const { getDB } = require("../utils/databaseUtil");

module.exports = class Favourites {
  constructor(houseId) {
    this.homeId = houseId;
  }

  save() {
    const db = getDB();

    return db
      .collection("favourites")
      .findOne({ homeId: this.homeId })
      .then((existingHome) => {
        if (!existingHome) {
          return db.collection("favourites").insertOne(this);
        }
        return Promise.resolve();
      });
  }

  static getFavourites() {
    const db = getDB();
    return db.collection("favourites").find().toArray();
  }

  static deleteById(delHomeId) {
    const db = getDB();
    return db.collection("favourites").deleteOne({ homeId: delHomeId });
  }
};
