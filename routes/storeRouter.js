const express = require("express");
const storeRouter = express.Router();
const path = require("path");
const rootDir = require("../utils/pathUtil");


const homeController = require("../controllers/storeControllers");
storeRouter.get("/", homeController.index);
storeRouter.get("/home", homeController.home);
storeRouter.get("/bookings", homeController.getBookings);
storeRouter.get("/favourites", homeController.favourites);

storeRouter.get("/home/:homeId", homeController.getHomeDetails);
storeRouter.post("/favourites",homeController.postAddToFavourites);
storeRouter.post("/favourites/delete/:homeId", homeController.postDeleteFavourites);

module.exports = storeRouter;
