// server.js

const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const jwt = require("jsonwebtoken");


// Import the controller
const recipeController = require('./controllers/recipeController');
const userController = require('./controllers/userController');

const app = express();
const PORT = 3000;

// --- MIDDLEWARE ---
// Serve static files from the 'public' directory
app.use(express.static('public'));
// Use body-parser to parse JSON request bodies
app.use(bodyParser.json());
app.use(cookieParser());

// --- AUTH ROUTES ---
app.post('/api/signup', userController.handleSignup);
app.post('/api/login', userController.handleLogin);
// --- logout route ---
app.post('/api/logout', (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});
// --- RESTful API ROUTES ---
// Connect the routes to the controller functions

// CREATE
app.post('/api/recipes', recipeController.handleAddRecipe);
// READ
app.get('/api/recipes', recipeController.handleGetAllRecipes);
// UPDATE
app.put('/api/recipes/:id', recipeController.handleUpdateRecipe);
// DELETE
app.delete('/api/recipes/:id', recipeController.handleDeleteRecipe);

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
// CHECK LOGIN
app.get('/api/check', (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(token, "my_secret_key");
    return res.json({ loggedIn: true });
  } catch (err) {
    return res.json({ loggedIn: false });
  }
});

