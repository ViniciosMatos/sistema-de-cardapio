const chooseFoods = document.getElementById("foods");
const chooseDrinks = document.getElementById("drinks");
const foodMenu = document.getElementById("food-menu");
const drinkMenu = document.getElementById("drink-menu");

function changeMenu(button) {
    if (button.id == "foods") {
        chooseFoods.classList.add("bg-lightgray");
        chooseDrinks.classList.remove("bg-lightgray");
        foodMenu.classList.remove("hidden");
        drinkMenu.classList.add("hidden");
        return;
    }
    if (button.id == "drinks") {
        chooseFoods.classList.remove("bg-lightgray");
        chooseDrinks.classList.add("bg-lightgray");
        foodMenu.classList.add("hidden");
        drinkMenu.classList.remove("hidden");
        return;
    }
}