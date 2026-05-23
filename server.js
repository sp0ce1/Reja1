const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  // "mongodb+srv://LEO:kpif2Ftqk0AHZ7s9@cluster0.tp9ctte.mongodb.net/reja?retryWrites=true&w=majority";
  "mongodb+srv://jonny:blask1207jonik@reja.jrctwxu.mongodb.net/?appName=Reja";

// "mongodb://jonny:<db_password>@ac-uk1cwey-shard-00-00.jrctwxu.mongodb.net:27017,ac-uk1cwey-shard-00-01.jrctwxu.mongodb.net:27017,ac-uk1cwey-shard-00-02.jrctwxu.mongodb.net:27017/?ssl=true&replicaSet=atlas-xixgxv-shard-0&authSource=admin&appName=Reja";

mongodb.connect(
  connectionString,
  {
    UseNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR: ON CONNECTION MongoDB");
    else {
      console.log("MongoDB connecton secceed :)");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3013;
      server.listen(PORT, function () {
        console.log(
          ` the server is running successfully on port ${PORT}, http://localhost:${PORT} `,
        );
      });
    }
  },
);

// const http = require("http");
// const { MongoClient } = require("mongodb");

// let db;
// const connectionString =
//   "mongodb+srv://jonny:blask1207jonik@reja.jrctwxu.mongodb.net/?appName=Reja";

// MongoClient.connect(
//   connectionString,
//   { useUnifiedTopology: true },
//   (err, client) => {
//     if (err) {
//       console.log("ERROR ON CONNECTION MongoDB");
//       console.log(err.message);
//     } else {
//       console.log("MongoDB connecton secceed :)");
//       module.exports = client;
//       const app = require("./app");
//       const server = http.createServer(app);
//       let PORT = 3000;
//       server.listen(PORT, function () {
//         console.log(
//           `the server is running successfully on port ${PORT}, http://localhost:${PORT}`
//         );
//       });
//     }
//   }
// );




