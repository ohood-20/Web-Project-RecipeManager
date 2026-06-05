# Web Project: Recipe Manager Application
# 🍽️ Recipe Manager App

A full-stack web application for managing personal recipes with user authentication. Users can create, read, update, and delete their own recipes in a secure and intuitive interface.

## 🎯 Project Goal

The goal of this project is to provide a simple yet powerful platform where users can:

- 📝 Store and organize their favorite recipes
- 🔐 Securely access their recipes with personal accounts
- ✏️ Edit and update recipes anytime
- 🗑️ Remove unwanted recipes
- 👀 View all recipes in a clean, responsive interface

## ✨ Features

| Feature | Description |
|---------|-------------|
| User Authentication | Sign up, login, and logout with JWT-based authentication |
| Add Recipe | Create new recipes with title, ingredients, and steps |
| View Recipes | Browse all your recipes in a organized list |
| Update Recipe | Modify existing recipes with new information |
| Delete Recipe | Remove recipes you no longer need |
| Responsive Design | Works on desktop, tablet, and mobile devices |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB |
| **Authentication** | JWT (JSON Web Tokens) + bcrypt |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Styling** | Custom CSS with modern animations |


## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation)

### Step 1: Clone the repository

```bash
git clone https://github.com/ohood-20/Recipe-Manager-App.git
cd Recipe-Manager-App

### Step 2: Install dependencies
npm install
### Step 3: Start MongoDB
Make sure MongoDB is running on your machine:

# On Windows (if installed as service)
net start MongoDB

# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

### Step 4: Run the application
node server.js

### Step 5: Open your browser
Navigate to: http://localhost:3000


📚 Course Information
This project was developed as part of a Web Development course assignment.

⭐ If you found this project helpful, please give it a star on GitHub!
