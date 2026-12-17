db = db.getSiblingDB("recipe_app");
db.recipes.drop();
db.pantries.drop();

// Task 1
db.recipes.insertMany[
  { "_id": "R1", "name": "Vegetable Pulao", "cuisine": "Indian", "diet": "veg", "time_min": 35,
    "ingredients": [{ "item": "rice", "qty": 1, "unit": "cup" }, 
        { "item": "carrot", "qty": 1, "unit": "pc" },
        { "item": "peas", "qty": 0.5, "unit": "cup" },
        { "item": "ghee", "qty": 2, "unit": "tbsp" }],
    "ratings": [5, 4, 4] }
    ,
  { "_id": "R2", "name": "Masala Omelette", "cuisine": "Indian", "diet": "egg", "time_min": 10,
    "ingredients": [{ "item": "egg", "qty": 2, "unit": "pc" }, 
    { "item": "onion", "qty": 1, "unit": "pc" },
    { "item": "chilli", "qty": 1, "unit": "pc" }],
    "ratings": [4] },

  { "_id": "R3", "name": "Pasta Arrabbiata", "cuisine": "Italian", "diet": "veg", "time_min": 25,
    "ingredients": [{ "item": "pasta", "qty": 200, "unit": "g" }, 
        { "item": "tomato", "qty": 3, "unit": "pc" },
        { "item": "garlic", "qty": 4, "unit": "clove" },
        { "item": "chilli", "qty": 1, "unit": "pc" }],
    "ratings": [5, 5, 3, 4] },

  { "_id": "R4", "name": "Chicken Curry", "cuisine": "Indian", "diet": "non-veg", "time_min": 50,
    "ingredients": [{ "item": "chicken", "qty": 500, "unit": "g" }, 
        { "item": "onion", "qty": 2, "unit": "pc" },
        { "item": "tomato", "qty": 2, "unit": "pc" }, 
        { "item": "garlic", "qty": 6, "unit": "clove" }],
    "ratings": [] },
  { "_id": "R5", "name": "Tomato Rice", "cuisine": "Indian", "diet": "veg", "time_min": 30,
    "ingredients": [{ "item": "rice", "qty": 1, "unit": "cup" }, 
        { "item": "tomato", "qty": 2, "unit": "pc" },
        { "item": "onion", "qty": 1, "unit": "pc" }] }
];

db.pantries.insertMany([
  { "_id": "home", "items": ["rice", "tomato", "onion", "chilli", "egg", "garlic"] }
]);
db.recipes.createIndex{ name: "text" };
print("--- Task 1d: veg recipes under 30 minutes ---");
(db.recipes.find({ diet: "veg", time_min: { $lt: 30 } }).toArray());
print("--- Task 1e: recipes using both tomato and onion ---");
(db.recipes.find({ "ingredients.item": { $all: ["tomato", "onion"] } }).toArray());
print("--- Task 1f: recipes with neither chicken nor egg ---");
(db.recipes.find({ "ingredients.item": { $nin: ["chicken", "egg"] } }).toArray());
print("--- Task 1g: text search for 'rice' ---");
db.recipes.find({ $text: { $search: "rice" } }).toArray();


// TASK 2

// TASK 3

// TASK 4
db.recipes.aggregate([
  { $match: { _id: { $in: ["R1", "R3"] } } },
  { $unwind: "$ingredients" },
  {
    $group: {
      _id: { item: "$ingredients.item", unit: "$ingredients.unit" },
      total_qty: { $sum: "$ingredients.qty" }
    }
  },
  { $match: { "_id.item": { $nin: pantryItems } } },
  {
    $project: {
      _id: 0,
      item: "$_id.item",
      unit: "$_id.unit",
      total_qty: 1
    }
  },
  { $sort: { item: 1 } }
]).toArray();


// TASK 5
