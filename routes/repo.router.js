const express = require("express");
const repoController = require("../controllers/repoController.js");

const repoRouter = express.Router();

repoRouter.post("/repo/create", repoController.createRepository);
repoRouter.get("/repo/all", repoController.getAllRepositories);
repoRouter.get("/repo/:userId", repoController.fetchRepositoryById);
repoRouter.get("/repo/name/:name", repoController.fetchRepositoryByName);
repoRouter.get("/repo/user/:userID", repoController.fetchRepositoriesForCurrentUser);
repoRouter.put("/repo/update/:userId", repoController.updateRepositoryById);
repoRouter.delete("/repo/delete/:userId", repoController.deleteRepositoryById);
repoRouter.patch("/repo/toggle/:userId", repoController.toggleRepositoryById);

module.exports = { repoRouter };
