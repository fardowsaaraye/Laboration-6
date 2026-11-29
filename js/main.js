"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Fardowsa Araye
 * 
 */

// Hämtar formuläret, sökfältet och elementet för felmeddelanden 
const searchForm = document.getElementById("searchform");
const searchInput = document.getElementById("search");
const errorElement = document.getElementById("error");


console.log(searchForm);
console.log(searchInput);
console.log(errorElement);

// Lyssnar efter när formuläret skickas in 
searchForm.addEventListener("submit", function (event){
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    console.log("Formuläret skickades in");
});

