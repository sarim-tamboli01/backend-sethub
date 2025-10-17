const express = require("express");
const userController = require("../controllers/userController.js");

const UserRouter = express.Router();

UserRouter.get("/allUsers", userController.getAllUsers);
UserRouter.post("/signup", userController.signup);
UserRouter.post("/login", userController.login);
UserRouter.get("/profile/:userId", userController.getUserProfile);
UserRouter.put("/updateProfile/:userId", userController.updateUserProfile);
UserRouter.delete("/deleteProfile/:userId", userController.deleteUserProfile);

module.exports = { UserRouter };