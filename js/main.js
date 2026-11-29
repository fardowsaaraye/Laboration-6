"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Fardowsa Araye
 * 
 */

// Hämtar formuläret, sökfältet och elementet för felmeddelanden och recept
const searchForm = document.getElementById("searchform");
const searchInput = document.getElementById("search");
const errorElement = document.getElementById("error");
const recipeElement = document.getElementById("recipe");


console.log(searchForm);
console.log(searchInput);
console.log(errorElement);

// Lyssnar efter när formuläret skickas in 
searchForm.addEventListener("submit", async function (event){
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    console.log("Formuläret skickades in");

    // Kontrollerar om sökfältet är tomt 
    if (searchTerm === "") {
        errorElement.textContent = "Du måste fylla i en sökfras!";
        return;
    }
    // rensar tidigare felmeddelanden 
    errorElement.textContent = "";

    // Hämtar recept från API
    const response = await fetch(`https://dummyjson.com/recipes/search?q=${searchTerm}`);
    const data = await response.json();

    console.log(data);
    console.log(data.recipes[0].name);

    // Visar receptets namn på webbsidan
    recipeElement.textContent = data.recipes[0].name;

    // Skapar ett bildelement för receptets bild
    const recipeImage = document.createElement("img");

    // Hämtar receptets bild-URL från API:et 
    recipeImage.src = data.recipes[0].image;

    // Lägger till bilden i recept-elementet 
    recipeElement.appendChild(recipeImage);

});

