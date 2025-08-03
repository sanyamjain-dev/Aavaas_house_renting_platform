const express = require("express");
const hostRouter = express.Router();


const hostController = require("../controllers/hostControllers");

hostRouter.get("/host/add-home", hostController.getHome);
hostRouter.get("/host/host-home-list", hostController.getHosthome);
hostRouter.post("/host/add-home", hostController.postHome);
hostRouter.get("/host/edit-home/:homeId",hostController.getEdithome);
hostRouter.post("/host/edit-home", hostController.postEdithome);
hostRouter.post("/host/delete-home/:homeId", hostController.postDeletehome);

module.exports = hostRouter;
