const mongo = require("mongodb");

const MongoClient = mongo.MongoClient;

const URL = "mongoDB_String";

let _db;

const mongoConnect = (Callback) => {
  MongoClient.connect(URL)
    .then((client) => {
      _db = client.db("aavaas");
      Callback();
    })
    .catch((err) => {
      console.log(err);
    });
};

const getDB = () => {
  if (!_db) {
    throw new Error("Mongo not connected!");
  }
  return _db;
};

exports.mongoConnect = mongoConnect;
exports.getDB = getDB;
