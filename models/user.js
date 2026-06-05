const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcryptjs');

const MONGO_URL = 'mongodb://localhost:27017';
const DB_NAME = 'recipes-db';
const COLLECTION_NAME = 'users';

let db;

async function connectUserDB() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  console.log("User Model connected to MongoDB!");
  db = client.db(DB_NAME);
}
connectUserDB();

// Create user (Signup)
async function createUser(userData) {
  const collection = db.collection(COLLECTION_NAME);

  const existing = await collection.findOne({ email: userData.email });
  if (existing) throw new Error("Email already registered");

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  return collection.insertOne({
    name: userData.name,
    email: userData.email,
    password: hashedPassword
  });

  
}

// Login user
async function findUser(email) {
  const collection = db.collection(COLLECTION_NAME);
  return await collection.findOne({ email });
}

module.exports = {
  createUser,
  findUser
};
