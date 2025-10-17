const express = require('express');
const { UserRouter } = require("./user.router.js");
const { repoRouter } = require("./repo.router.js");
const { issueRouter } = require("./issue.router.js");


const mainRouter = express.Router();
mainRouter.use(issueRouter);
mainRouter.use(UserRouter);
mainRouter.use(repoRouter);
mainRouter.get("/",(req,res)=>{
      res.send("welcom");
    });

module.exports = { mainRouter };