// models/employee.js

const { MongoClient, ObjectId } = require('mongodb');

// --- DATABASE CONNECTION SETUP ---
// replaced URL with YOUR mongodb server for URL
// Local DB
const MONGO_URL = 'mongodb://localhost:27017';
const DB_NAME = 'recipes-db';
const COLLECTION_NAME = 'recipes';
let db;

// This function connects to the database and is called once when the server starts.
async function connectToDb() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  console.log('Model connected to MongoDB!');
  db = client.db(DB_NAME);
}
connectToDb(); // Connect as soon as the model is loaded

// --- MODEL FUNCTIONS ---
// These functions are the only place where we interact with the database.

// Create/add Recipe
async function addRecipe(recipeData) {
  const collection = db.collection(COLLECTION_NAME);
  return await collection.insertOne(recipeData);
}


// Function to retrieve all Recipes from the database.
// async function getAllRecipes() {
//   const collection = db.collection(COLLECTION_NAME);
//   return await collection.find({}).toArray();
// }

// Delete Recipe
async function deleteRecipe(recipeId) {
  const collection = db.collection(COLLECTION_NAME);
  return await collection.deleteOne({ _id: new ObjectId(recipeId) });
}

// Update Recipe
async function updateRecipe(recipeId, updatedData) {
  const collection = db.collection(COLLECTION_NAME);
  return await collection.updateOne(
    { _id: new ObjectId(recipeId) },
    { $set: updatedData }
  );
}

// Function to retrieve all Recipes from the database for each user by ID.
async function getUserRecipes(userId) {
  const collection = db.collection(COLLECTION_NAME);
  return await collection.find({ userId: userId }).toArray();
}

// Export the functions so the Controller can use them.
module.exports = {
  addRecipe,
  // getAllRecipes,
  deleteRecipe,
  updateRecipe,
  getUserRecipes
};
