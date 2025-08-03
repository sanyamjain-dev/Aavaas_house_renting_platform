const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const path = require("path");
const rootDir = require("./utils/pathUtil");
app.set("view engine", "ejs");
app.set("views", "views");

app.use(bodyParser.urlencoded());

const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const homeController = require("./controllers/storeControllers");
const {mongoConnect} = require("./utils/databaseUtil");

app.use(express.static(path.join(rootDir, "public")));
app.use(storeRouter);
app.use(hostRouter);

app.use(homeController.error);

const PORT = 3001;

mongoConnect(() => {
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
});
