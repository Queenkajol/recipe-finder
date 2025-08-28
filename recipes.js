const APP_ID = "4892754d";
const APP_KEY = "f3553ed1fd0a7daba79f99def7faf274";
const USER_ID = "QueenYadav"; // from your Edamam dashboard

async function searchRecipes() {
  const query = document.getElementById("searchInput").value.trim();
  const resultsDiv = document.getElementById("results");
  const msgDiv = document.getElementById("message");

  resultsDiv.innerHTML = "";
  msgDiv.innerHTML = "";

  if (!query) {
    msgDiv.innerHTML = "⚠️ Please enter a recipe name!";
    return;
  }

  msgDiv.innerHTML = "⏳ Searching recipes...";

  try {
    const res = await fetch(
      `https://api.edamam.com/api/recipes/v2?type=public&q=${encodeURIComponent(query)}&app_id=${APP_ID}&app_key=${APP_KEY}`,
      {
        headers: {
          "Edamam-Account-User": USER_ID
        }
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();
    console.log(data); // Debug

    if (!data.hits || data.hits.length === 0) {
      msgDiv.innerHTML = "❌ No recipes found!";
      return;
    }

    msgDiv.innerHTML = "";
    data.hits.forEach(hit => {
      const recipe = hit.recipe;
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.label}">
        <h3>${recipe.label}</h3>
        <a href="${recipe.url}" target="_blank">View Recipe</a>
      `;
      resultsDiv.appendChild(card);
    });
  } catch (error) {
    msgDiv.innerHTML = "⚠️ Error fetching recipes. Please try again later.";
    console.error("Fetch failed:", error);
  }
}

// ✅ Fix: connect button + Enter key
document.getElementById("searchBtn").addEventListener("click", searchRecipes);
document.getElementById("searchInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchRecipes();
  }
});
