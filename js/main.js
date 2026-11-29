"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Fardowsa Araye
 * 
 */

// Hämtar formuläret, sökfältet och elementeten som används för visa recept och meddelanden
const searchForm = document.getElementById("searchform");
const searchInput = document.getElementById("search");
const errorElement = document.getElementById("error");
const recipeElement = document.getElementById("recipe");
const messageElement = document.getElementById("message");


console.log(searchForm);
console.log(searchInput);
console.log(errorElement);

// Funktion som hanterar sökningen 
function handleSearch(searchTerm) {

     // rensar tidigare sökresultat och gamla meddelanden 
    recipeElement.innerHTML = "";
    messageElement.textContent = "";

      // Kontrollerar om sökfältet är tomt 
    if (searchTerm === "") {
        errorElement.textContent = "Du måste fylla i en sökfras!";
        return;
  }

  // rensar tidigare felmeddelanden 
    errorElement.textContent = "";
 }

 // Funktion som hämtar recept från API
 async function fetchRecipes(searchTerm) {

 try {
    const response = await fetch(`https://dummyjson.com/recipes/search?q=${searchTerm}`);

    // Kontrollera om serverns svar är godkänt 
    if (!response.ok) { 
        throw new error ("Något gick fel vid hämtningen av recept."); 
         }
    const data = await response.json();

     return data;

} catch (error) {
        console.log(error);
        // visar ett felmeddelande på webbsidan om något går fel
        messageElement.textContent = "Det gick inte att hämta recepten. Försök igen."
    }
}

// Funktion som visar receptet på webbsidan 
function displayRecipe(recipe) {

    // Skapar en rubrik för receptets namn 
    const recipeHeading = document.createElement("h2");

    // Visar receptets namn i rubriken
    recipeHeading.textContent = recipe.name;

    // Lägger till rubriken på webbsidan
    recipeElement.appendChild(recipeHeading);

    // Skapar ett bildelement för receptets bild
    const recipeImage = document.createElement("img");

    // Hämtar receptets bild-URL från API:et 
    recipeImage.src = recipe.image;

    // Lägger till bilden i recept-elementet 
    recipeElement.appendChild(recipeImage);

    // Skapar ett element för att visa antalet portioner 
    const servingsElement = document.createElement("p");

    // Visar antalet portioner i elementet 
    servingsElement.textContent = "Servings: " + recipe.servings;

    // Lägger till antal portioner på webbsidan 
    recipeElement.appendChild(servingsElement);

    // Skapar ett element för visa förberedelsetiden
    const prepTimeElement = document.createElement("p");

    // Visar förberedelsetiden 
    prepTimeElement.textContent = "Prep Time: " + recipe.prepTimeMinutes + "minutes";

    // Lägger till förberedelsetiden på webbisdan 
    recipeElement.appendChild(prepTimeElement);

    // Skapar ett element för tillagningstiden 
    const cookTimeElement = document.createElement("p");

    // Visar tillagningstiden 
    cookTimeElement.textContent = "Cook time: " + recipe.cookTimeMinutes + "minutes";

    // Lägger till tillagningstiden på webbsidan 
    recipeElement.appendChild(cookTimeElement);

    // Skapar ett element för svårighetsgraden
    const difficultyElement = document.createElement("p");

    // Visar receptets svårighetsgrad
    difficultyElement.textContent = "Difficulty: " + recipe.difficulty;

    // Lägger till svårighetsgraden på webbsidan 
    recipeElement.appendChild(difficultyElement);

    // Skapar en rubik för ingredienserna 
    const ingredientsHeading = document.createElement("h3");

    // Anger rubrikens text
    ingredientsHeading.textContent = "Ingredients";

    // Lägger till rubriken på webbsidan
    recipeElement.appendChild(ingredientsHeading);

    // Skapar en lista för ingredienserna
    const ingredientsList = document.createElement("ul");

    // Går igenom receptets ingredienser
    for (const ingredient of recipe.ingredients) {

    // Skapar ett list-element för varje ingrediens
    const ingredientItem = document.createElement("li");

    // Lägger ingrediensen i list-elementet 
      ingredientItem.textContent = ingredient;
    
    // Lägger till ingrediensen i listan  
    ingredientsList.appendChild(ingredientItem);
}

    // Lägger till ingredienslistan på webbsidan
    recipeElement.appendChild(ingredientsList);

    // Skapar en rubrik för instruktionerna 
    const instructionsHeading = document.createElement("h3");

    // Anger rubrikens text
    instructionsHeading.textContent = "Instructions";

    // Lägger till rubriken på webbsidan
    recipeElement.appendChild(instructionsHeading);

    // Skapar en lista för instruktionerna 
    const instructionsList = document.createElement("ol");

    // Går igenom receptets instruktioner
    for (const instruction of recipe.instructions) {
        
        // Skapar ett list-element för varje instruktion
        const instructionItem = document.createElement("li");

        // Lägger in instruktionen i list-elementet 
        instructionItem.textContent = instruction;

        // Lägger till instruktionen i listan
        instructionsList.appendChild(instructionItem);
        }

    // Lägger till instruktionerna på webbsidan
    recipeElement.appendChild(instructionsList);

}


// Lyssnar efter när formuläret skickas in 
searchForm.addEventListener("submit", async function (event){
    event.preventDefault();

    const searchTerm = searchInput.value.trim();
  
      console.log("Formuläret skickades in");

   // Anropar funktionen som hanterar sökningen 
   handleSearch(searchTerm);

   // Kontrollerar om sökfältet är tomt 
   if (searchTerm === "") { 
    return 
}
   // Hämtar recept från API
   const data = await fetchRecipes(searchTerm);

   if (!data) {
    return 
    }

    // Kontrollerar om sökningen inte gav några träffar
    if (data.recipes.length === 0) {
        messageElement.textContent = "Inget recept hittades, prova ett annat sökfras..";
        return;

}
    console.log(data);
    console.log(data.recipes[0].name);
    console.log(data.recipes[0].servings);
    console.log(data.recipes[0].prepTimeMinutes);
    console.log(data.recipes[0].cookTimeMinutes);
    console.log(data.recipes[0].difficulty);
    console.log(data.recipes[0].ingredients);
    console.log(data.recipes[0].instructions);

    // Anropar funktionen som visar receptet 
    displayRecipe(data.recipes[0]);
   
});

