// controllers/recipeController.js

// Import the Model so the Controller can interact with the database.
const Recipe = require('../models/recipe');
// Import the dependency
const jwt = require("jsonwebtoken");
const SECRET = "my_secret_key";


// Controller function to handle adding a new Recipe.
async function handleAddRecipe(req, res) {
  try {
    // The Recipe data is in the request body Recipe.
     // الحصول على التوكن من الكوكي
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    // فك التوكن واستخراج userId
    const decoded = jwt.verify(token, SECRET);

    const newRecipe = {
      ...req.body,
      userId: decoded.id   // نضيف المستخدم صاحب الوصفة
    };

    const result = await Recipe.addRecipe(newRecipe);

    res.status(201).json({
      message: "Recipe added!",
      recipeId: result.insertedId
    });

  } catch (error) {
    res.status(500).json({ message: "Error adding recipe", error: error.message });
  }
}

// Controller function to handle retrieving all recipes.
async function handleGetAllRecipes(req, res) {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, SECRET);

    const recipes = await Recipe.getUserRecipes(decoded.id);
    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving recipes", error });
  }
}

// Update
async function handleUpdateRecipe(req, res) {
  try {
    const recipeId = req.params.id;
    const updatedData = req.body;

    const result = await Recipe.updateRecipe(recipeId, updatedData);
    res.status(200).json({ message: "Recipe updated!" });
  } catch (error) {
    res.status(500).json({ message: "Error updating recipe", error });
  }
}

// Controller function to handle deleting an recipe.
async function handleDeleteRecipe(req, res) {
  try {
    // The recipe ID is in the URL parameters.
    const recipeId = req.params.id;

    const result = await Recipe.deleteRecipe(recipeId);
    res.status(200).json({ message: "Recipe deleted!" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting recipe", error });
  }
}

module.exports = {
  handleAddRecipe,
  handleGetAllRecipes,
  handleUpdateRecipe,
  handleDeleteRecipe,
};
