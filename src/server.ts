import { Server } from "http"
import app from "./app";
import mongoose from "mongoose";
import { envVars } from "./app/config/env";
let server: Server;




const startServer = async () => {
  try {
    // console.log(envVars.NODE_ENV);
    await mongoose.connect(envVars.DB_URL);
    
    console.log("Connected to MongoDB usuing Mongoose");
    
    server = app.listen(5000, () => {
        console.log("server is listining to port 5000")
    })
  } catch (error) {
    console.log(error);
    
  }

}
startServer()





process.on("SIGTERM", () => {
  console.log("SIGTERM signal recieved... Server shutting down..");

  if (server) {
      server.close(() => {
          process.exit(1)
      });
  }

  process.exit(1)
})

process.on("SIGINT", () => {
  console.log("SIGINT signal recieved... Server shutting down..");

  if (server) {
      server.close(() => {
          process.exit(1)
      });
  }

  process.exit(1)
})

process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejecttion detected... Server shutting down..", err);

  if (server) {
      server.close(() => {
          process.exit(1)
      });
  }

  process.exit(1)
})

process.on("uncaughtException", (err) => {
  console.log("Uncaught Exception detected... Server shutting down..", err);

  if (server) {
      server.close(() => {
          process.exit(1)
      });
  }

  process.exit(1)
})
// throw new Error("I forgot to handle this local erro")

// Promise.reject(new Error("I forgot to catch this promise"))


