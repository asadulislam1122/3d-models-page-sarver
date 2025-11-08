const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://paktish-model:bLahs6Cm8iyrqOdc@cluster-first-server-ap.bcgcgzv.mongodb.net/?appName=Cluster-first-server-app";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const db = client.db("paktish-model");
    const modelsCollection = db.collection("models");

    // get
    // find
    // findOne

    app.get("/models", async (req, res) => {
      const result = await modelsCollection.find().toArray();
      res.send(result);
    });
    // latest model
    app.get("/latest-models", async (req, res) => {
      const result = await modelsCollection
        .find()
        .sort({
          created_at: -1,
        })
        .limit(6)
        .toArray();
      res.send(result);
    });
    // akta id ar jonno get korbo
    app.get("/models/:id", async (req, res) => {
      const { id } = req.params;
      // console.log(id);
      const result = await modelsCollection.findOne({ _id: new ObjectId(id) });
      res.send({
        // success: true,
        result,
      });
    });

    // post
    // insertOne

    app.post("/models", async (req, res) => {
      const data = req.body;
      const result = await modelsCollection.insertOne(data);
      res.send(result);
    });
    // put
    // update
    // update One

    app.put("/models/:id", async (req, res) => {
      const { id } = req.params;
      const data = req.body;
      const objactId = new ObjectId(id);
      const filter = { _id: objactId };
      const update = {
        $set: data,
      };
      // console.log(id, data);
      const result = await modelsCollection.updateOne(filter, update);
      res.send({
        success: true,
        result,
      });
    });
    //delete
    // deleteOne()
    app.delete("/models/:id", async (req, res) => {
      const { id } = req.params;
      const result = await modelsCollection.deleteOne({
        _id: new ObjectId(id),
      });
      res.send({
        success: true,
        result,
      });
    });
    //
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World! I am Asadul islam islam");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
