const Home = require("../models/home");

exports.getHome = (req, res, next) => {
  const editing = false;
  res.render("host/edit-home", {
    pageTitle: "add-home",
    currentPage: "addHome",
    editing: editing,
  });
};

exports.getEdithome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";

  Home.findById(homeId).then((home) => {
    if (!home) {
      console.log("Home is not found");
      res.redirect("/host/host-home-list");
    }

    res.render("host/edit-home", {
      pageTitle: "edit-home",
      currentPage: "host-home-list",
      home: home,
      editing: editing,
    });
  });
};

exports.getHosthome = (req, res, next) => {
  Home.fetchAll().then((registeredHomes) => {
    res.render("host/host-home-list", {
      registeredHomes,
      pageTitle: "Host-homes",
      currentPage: "host-home-list",
    });
  });
};

exports.postHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl, description } =
    req.body;
  const home = new Home(
    houseName,
    price,
    location,
    rating,
    photoUrl,
    description
  );
  home.save().then(() => {
    console.log("Home Saved Successfully");
  });

  res.redirect("/host/host-home-list");
};

exports.postEdithome = (req, res, next) => {
  const { id, houseName, price, location, rating, photoUrl, description } =
    req.body;

  const home = new Home(
    houseName,
    price,
    location,
    rating,
    photoUrl,
    description,
    id
  );
  home.save();

  res.redirect("/host/host-home-list");
};

exports.postDeletehome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.deleteById(homeId).then(() => {
    res.redirect("/host/host-home-list");
  });
};
