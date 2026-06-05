// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Check Login Status ---
  function checkLoginStatus() {
    return fetch("/api/check", {
      method: "GET"
    })
      .then(res => res.json());
  }

  // Logic for the 'Display all recipes' page
  if (document.getElementById('recipe-list')) {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(recipes => {
        const list = document.getElementById('recipe-list');
        list.innerHTML = ""; // Clear existing list to prevent duplicates
        
        recipes.forEach(r => {
           const li = document.createElement("li");
           

           li.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              
              <div>
                <strong>${r.title}</strong><br>
                Ingredients: ${r.ingredients}<br>
                Steps: ${r.steps}<br>
                <small>ID: ${r._id}</small>
              </div>

              <div style="display: flex; gap: 5px;">
                
                <button class="btn-update" style="
                  background-color: #f96221; 
                  padding: 5px 10px; 
                  font-size: 12px; 
                  border-radius: 8px;">
                  Update ✏️
                </button>

                <button class="btn-delete" style="
                  background-color: #dc3545; 
                  padding: 5px 10px; 
                  font-size: 12px; 
                  border-radius: 8px;">
                  Delete 🗑️
                </button>

              </div>
            </div>
            <hr>`;
          
          // Delete Button
          const deleteBtn = li.querySelector('.btn-delete');
          deleteBtn.addEventListener('click', () => {
            if (confirm(`Delete "${r.title}"?`)) {
              fetch(`/api/recipes/${r._id}`, { method: "DELETE" })
                .then(res => res.json())
                .then(d => {
                  alert(d.message);
                  window.location.reload(); // Refresh page to remove item
                });
            }
          });

          // Update Button
          const updateBtn = li.querySelector('.btn-update');
          updateBtn.addEventListener('click', () => {
             // Save current recipe to Session Storage to auto-fill the form later
             sessionStorage.setItem("editRecipe", JSON.stringify(r));
             // Redirect to Update page
             window.location.href = "updateRecipe.html";
          });

          list.appendChild(li);
        });
      });
  }

  // Add Recipe Form page
  if (document.getElementById('add-form')) {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

       const data = {
        title: form.title.value,
        ingredients: form.ingredients.value,
        steps: form.steps.value,
      };
      
      fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      .then(res => res.json())
        .then(d => {
          document.getElementById("message").textContent = d.message;
          form.reset();
      });
    });
  }

  // Logic for the 'Delete Recipe' page (Kept as fallback)
 if (document.getElementById("delete-form")) {
    const form = document.getElementById("delete-form");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const recipeId = form.id.value;

      fetch(`/api/recipes/${recipeId}`, {
        method: "DELETE"
      })
        .then(res => res.json())
        .then(d => {
          document.getElementById("message").textContent = d.message;
          form.reset();
        });
    });
  }

  // Update Recipe (updateRecipe.html)
  if (document.getElementById("update-form")) {
    const form = document.getElementById("update-form");
    
    const recipeData = sessionStorage.getItem("editRecipe");
    if (recipeData) {
      const r = JSON.parse(recipeData);
      // Auto-fill the form inputs
      form.id.value = r._id;
      if(form.title) form.title.value = r.title;
      if(form.ingredients) form.ingredients.value = r.ingredients;
      if(form.steps) form.steps.value = r.steps;
      
      // Clear storage
      sessionStorage.removeItem("editRecipe");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const id = form.id.value;

      const updatedData = {
        title: form.title.value,
        ingredients: form.ingredients.value,
        steps: form.steps.value,
      };
      fetch(`/api/recipes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      })
      .then(res => res.json())
      .then(d => {
        document.getElementById("message").textContent = d.message;
      });
    });
  }

  // Logout Button
  if (document.getElementById("logout-btn")) {
    document.getElementById("logout-btn").addEventListener("click", (e) => {
      e.preventDefault();

      fetch("/api/logout", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          // بعد تسجيل الخروج يتم التوجيه إلى الموقع
          window.location.href = "index.html";
        });
    });
  }

  // Protect Pages
  const protectedPages = [
    "addRecipe.html",
    "updateRecipe.html",
    "deleteRecipe.html",
    "viewRecipes.html",
    "home.html"
  ];

  const currentPage = location.pathname.split("/").pop();

  if (protectedPages.includes(currentPage)) {
    checkLoginStatus().then(res => {
      if (!res.loggedIn) {
        // إعادة توجيه
        window.location.href = "signup.html";
      }
    });
  }

  // Hide login/signup if user already logged in
  if (currentPage === "index.html") {
    checkLoginStatus().then(res => {
      if (res.loggedIn) {
        // إذا دخل للصفحة الرئيسية وهو مسجل دخول → نوجهه للصفحة الرئيسية الخاصة
        window.location.href = "viewRecipes.html"; // Or home.html based on preference
      }
    });
  }
  
  // Show welcome name on home page
  if (location.pathname.includes("home.html")) {
    const username = localStorage.getItem("username");
    if (document.getElementById("welcome")) {
       document.getElementById("welcome").textContent = `Welcome, ${username || 'User'}!`;
    }
  }

  // Redirect index to home if logged in (Duplicate check optimized)
  if (currentPage === "index.html") {
    checkLoginStatus().then(res => {
      if (res.loggedIn) {
        window.location.href = "home.html";
      }
    });
  }

});