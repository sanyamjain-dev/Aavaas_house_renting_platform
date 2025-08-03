const Favourites = require("../models/favourites");
const Home = require("../models/home");

exports.index = (req, res, next) => {
  Home.fetchAll().then((registeredHomes) => {
    res.render("store/index", {
      registeredHomes,
      pageTitle: "Aavaas",
      currentPage: "index",
    });
  });
};

exports.home = (req, res, next) => {
  Home.fetchAll().then((registeredHomes) => {
    res.render("store/home-list", {
      registeredHomes,
      pageTitle: "Homes",
      currentPage: "Home",
    });
  });
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  });
};

exports.favourites = (req, res, next) => {
  Favourites.getFavourites().then((favourites) => {
    favourites = favourites.map((fav) => fav.homeId);
    Home.fetchAll().then((registeredHomes) => {
      const favouritesHomes = registeredHomes.filter((home) =>
        favourites.includes(home._id.toString())
      );
      res.render("store/favourite-list", {
        favouritesHomes: favouritesHomes,
        pageTitle: "favourites home",
        currentPage: "favourites",
      });
    });
  });
};

exports.postAddToFavourites = (req, res, next) => {
  const homeId = req.body.id;
  const fav = new Favourites(homeId);
  fav
    .save()
    .then((result) => {})
    .catch((err) => {
      console.log("Error while saving favourites", err);
    })
    .finally(() => {
      res.redirect("/favourites");
    });
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then((home) => {
    if (!home) {
      res.redirect("/home");
    } else {
      res.render("store/home-detail", {
        home: home,
        pageTitle: "home-detail",
        currentPage: "home",
      });
    }
  });
};

exports.postDeleteFavourites = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourites.deleteById(homeId)
    .then((result) => {})
    .catch((err) => {
      console.log("Error while removing favourites", err);
    })
    .finally(() => {
      res.redirect("/favourites");
    });
};

exports.error = (req, res, next) => {
  res.render("404", { pageTitle: "Page not found" });
};
