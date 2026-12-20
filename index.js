const products = [
  { id: 1, name: "iPhone 15", price: 180000 },
  { id: 2, name: "Samsung Galaxy S24", price: 165000 },
  { id: 3, name: "AirPods Pro", price: 65000 },
  { id: 4, name: "Apple Watch SE", price: 85000 },
  { id: 5, name: "Dell Laptop", price: 140000 },
  { id: 6, name: "HP Monitor", price: 35000 },
  { id: 7, name: "Asus Keyboard", price: 12000 },
  { id: 8, name: "Sony Headphones", price: 45000 },
  { id: 9, name: "Acer Laptop", price: 110000 },
  { id: 10, name: "Logitech Mouse", price: 8000 },
  { id: 11, name: "Apple iPad", price: 95000 },
  { id: 12, name: "Samsung Tablet", price: 55000 },
];

// 1. Show all products sorted by price (low to high)
const result1 = [...products].sort((a, b) => a.price - b.price);
console.log("1. Low to High:", result1);

// 2. Products costing more than 45000, sorted high to low
const result2 = products
  .filter((item) => item.price > 45000)
  .sort((a, b) => b.price - a.price);
console.log("2. Above 45000, High to Low:", result2);

// 3. Increase every product price by 10%
const result3 = products.map((item) => ({
  ...item,
  price: item.price * 1.10,
}));
console.log("3. Prices Increased by 10%:", result3);

// 4. Product names starting with A or a
const result4 = products.filter((item) =>
  item.name.toLowerCase().startsWith("a")
);
console.log("4. Names Starting with A:", result4);

// 5. Top 3 most expensive products
const result5 = [...products]
  .sort((a, b) => b.price - a.price)
  .slice(0, 3);
console.log("5. Top 3 Most Expensive:", result5);

// 6. Label products as Below Average or Above Average
const total = products.reduce((sum, item) => sum + item.price, 0);
const average = total / products.length;

const result6 = products.map((item) => ({
  ...item,
  status: item.price > average ? "Above Average" : "Below Average",
}));

console.log("6. Average Price:", average);
console.log("6. Products with Average Label:", result6);
