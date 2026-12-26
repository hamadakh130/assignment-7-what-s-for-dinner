
var meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=900",
    country: "Italian", level: "Easy", rating: 4.8, reviews: 234,
    prep: "15 min", cook: "20 min", servings: "4 people",
    ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", "4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper", "Salt for pasta water"],
    instructions: ["Boil the spaghetti in salted water until al dente.", "Cook the diced pancetta in a large skillet until crispy, about 5-7 minutes.", "Whisk the eggs with both cheeses and black pepper.", "Keep 1 cup of pasta water, then drain and add the pasta to the skillet.", "Remove from heat, pour in the egg mixture and toss quickly. Add pasta water as needed.", "Serve immediately with extra cheese and pepper."],
    nutrition: { Calories: "520 kcal", Protein: "28g", Carbohydrates: "62g", Fat: "18g", Fiber: "3g", Sodium: "680mg" },
    tips: ["Use room temperature eggs for a smoother sauce", "Work quickly to avoid scrambling the eggs", "Reserve extra pasta water for creaminess", "Never add cream to authentic carbonara"]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    country: "American", level: "Easy", rating: 4.6, reviews: 421,
    prep: "15 min", cook: "20 min", servings: "4 people",
    ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce"],
    instructions: ["Divide the beef into 4 patties and make a small indent in the center.", "Season both sides with salt and pepper.", "Cook on high heat for 4-5 minutes per side, until cooked through (71°C).", "Add cheese in the last minute and cover to melt.", "Toast the buns lightly.", "Assemble with sauce and vegetables."],
    nutrition: { Calories: "650 kcal", Protein: "38g", Carbohydrates: "42g", Fat: "35g", Fiber: "2g", Sodium: "920mg" },
    tips: ["Don't press down on the burgers while cooking", "The center indent stops them puffing up", "Rest the patties for 2-3 minutes", "Toast the buns for better texture"]
  },
  {
    name: "Margherita Pizza",
    description: "Thin crust pizza with tomato, mozzarella, and basil",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    country: "Italian", level: "Medium", rating: 4.7, reviews: 318,
    prep: "20 min", cook: "12 min", servings: "3 people",
    ingredients: ["1 pizza dough", "1/2 cup tomato sauce", "200g mozzarella", "Fresh basil leaves", "1 tbsp olive oil", "Salt"],
    instructions: ["Heat the oven to 250°C.", "Stretch the dough into a thin circle.", "Spread the sauce and add the mozzarella.", "Bake for 10-12 minutes.", "Top with basil and olive oil."],
    nutrition: { Calories: "480 kcal", Protein: "21g", Carbohydrates: "58g", Fat: "18g", Fiber: "3g", Sodium: "790mg" },
    tips: ["Preheat the oven well", "Don't add too much sauce", "Add the basil after baking"]
  },
  {
    name: "Beef Tacos",
    description: "Crispy tacos filled with spiced beef and fresh toppings",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900",
    country: "Mexican", level: "Easy", rating: 4.5, reviews: 196,
    prep: "10 min", cook: "15 min", servings: "4 people",
    ingredients: ["400g ground beef", "8 taco shells", "1 tbsp taco seasoning", "Shredded lettuce", "Diced tomatoes", "Cheddar cheese", "Sour cream"],
    instructions: ["Brown the beef in a pan until fully cooked.", "Add the seasoning and a splash of water.", "Simmer for 5 minutes.", "Warm the taco shells.", "Fill with beef and toppings."],
    nutrition: { Calories: "430 kcal", Protein: "25g", Carbohydrates: "28g", Fat: "24g", Fiber: "4g", Sodium: "610mg" },
    tips: ["Drain the extra fat", "Warm the shells so they stay crisp", "Serve with lime wedges"]
  },
  {
    name: "Grilled Chicken Salad",
    description: "A light and fresh salad with juicy grilled chicken",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
    country: "Mediterranean", level: "Easy", rating: 4.4, reviews: 152,
    prep: "15 min", cook: "15 min", servings: "2 people",
    ingredients: ["2 chicken breasts", "Mixed greens", "Cherry tomatoes", "1 cucumber", "2 tbsp olive oil", "1 tbsp lemon juice", "Salt and pepper"],
    instructions: ["Season the chicken.", "Grill 6-7 minutes per side, until cooked through (74°C).", "Chop the vegetables.", "Mix the oil and lemon juice.", "Slice the chicken and toss everything."],
    nutrition: { Calories: "380 kcal", Protein: "40g", Carbohydrates: "12g", Fat: "19g", Fiber: "4g", Sodium: "420mg" },
    tips: ["Flatten the chicken so it cooks evenly", "Rest it before slicing", "Add the dressing just before serving"]
  }
];

var currentIndex = -1;

function getRandomMeal() {
  var index;


  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === currentIndex);

  currentIndex = index;
  displayMeal();
}

function displayMeal() {
  var meal = meals[currentIndex];
  var ids = ["name", "description", "country", "level", "rating", "prep", "cook", "servings"];

  for (var i = 0; i < ids.length; i++) {
    document.getElementById(ids[i]).textContent = meal[ids[i]];
  }

  document.getElementById("reviews").textContent = "(" + meal.reviews + " reviews)";
  document.getElementById("image").src = meal.image;
  document.getElementById("image").alt = meal.name;
  document.getElementById("saveBtn").classList.remove("saved");


  showTab("ingredients", document.querySelector(".tab"));
}

function showTab(tabName, button) {
  var meal = meals[currentIndex];
  var html = "";

  var tabs = document.querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
  }
  button.classList.add("active");

  if (tabName === "ingredients") {
    html = createList(meal.ingredients, "ingredients");
  } else if (tabName === "instructions") {
    html = createList(meal.instructions, "steps");
  } else if (tabName === "nutrition") {
    html = '<div class="nutrition">';
    for (var key in meal.nutrition) {
      html += "<div><span>" + key + "</span><b>" + meal.nutrition[key] + "</b></div>";
    }
    html += "</div>";
  } else {
    for (var j = 0; j < meal.tips.length; j++) {
      html += '<p class="tip"><i class="fa-solid fa-circle-check"></i>' + meal.tips[j] + "</p>";
    }
  }

  document.getElementById("content").innerHTML = html;
  document.getElementById("content").scrollTop = 0;
}

function createList(items, className) {
  var html = '<ol class="' + className + '">';
  for (var i = 0; i < items.length; i++) {
    html += '<li><span class="number">' + (i + 1) + "</span>" + items[i] + "</li>";
  }
  return html + "</ol>";
}

document.getElementById("saveBtn").onclick = function () {
  this.classList.toggle("saved");
};

getRandomMeal();
