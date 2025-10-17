const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const http = require("http");
const {Server} = require("socket.io");
const {mainRouter} = require("./routes/main.router.js");

const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init.js");
const { addRepo } = require("./controllers/add.js");
const { commitRepo } = require("./controllers/commit.js");
const { pushRepo } = require("./controllers/push.js");
const { pullRepo } = require("./controllers/pull.js");
const { revertRepo } = require("./controllers/revert.js");
const { Socket } = require("dgram");
dotenv.config();

yargs(hideBin(process.argv))
  .command("start", "starts a new server", {}, startServer)
  .command("init", "initialize a new repository", {}, initRepo)
  .command(
    "add <file>",
    "add a new file to the repository",
    (yargs) => {
      yargs.positional("file", {
        describe: " File to add to the staging area ",
        type: "string",
      });
    },
    (argv) => {
      addRepo(argv.file);
    }
  )
  .command(
    "commit <message>",
    "commit the changes in the repository",
    (yargs) => {
      yargs.positional("message", {
        describe: " Message to commit the changes ",
        type: "string",
      });
    },
    (argv) => {
      commitRepo(argv.message);
    }
  )
  .command("push", "push the changes to the remote repository", {}, pushRepo)
  .command("pull", "pull the changes from the remote repository", {}, pullRepo)
  .command(
    "revert <commitID>",
    "revert the changes to the previous commit",
    (yargs) => {
      yargs.positional("commitID", {
        describe: " ID of the commit to revert to ",
        type: "string",
      });
    },
    (argv) => {
      revertRepo(argv.commitID);
    }
  )
  .demandCommand(1, "you need at lest one command")
  .help().argv;

function startServer() {
  const app = express();
  const port = process.env.PORT || 3002;

  app.use(bodyParser.json());
  app.use(express.json());

  const mongoURI = process.env.MONGODB_URI;
  mongoose
    .connect(mongoURI, {
      tls: true,
    })
    .then(() => console.log("connected to the database"))
    .catch((err) => console.error(`error: ${err}`));

    app.use(cors({origin: "*"}));

    app.use("/",mainRouter);


    let user = "test";

    const httpServer = http.createServer(app);
    const io = new Server(httpServer,{
      cors:{
        origin:"*",
        methods:["GET", "POST"]
      },
    });

    io.on("connection",(socket)=>{
      socket.on("joinRoom",(userID)=>{
        user = userID;
        console.log("====")
        console.log(user)
        console.log("====")
        socket.join(userID);
      });

      
    });

    const db = mongoose.connection;
    db.once("open",() =>{
      console.log("CRUD  operations called");
    });

    httpServer.listen(port, () => {console.log(`Server running on port ${port}`) });
}