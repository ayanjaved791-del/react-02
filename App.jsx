import React from "react";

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

function App() {

  // 1. Sort products: Low to High
  const lowToHigh = [...products].sort((a, b) => a.price - b.price);

  // 2. Products above 45000: High to Low
  const expensiveProducts = products
    .filter((item) => item.price > 45000)
    .sort((a, b) => b.price - a.price);

  // 3. Increase prices by 10%
  const increasedPrices = products.map((item) => ({
    ...item,
    price: item.price + item.price * 0.10,
  }));

  // 4. Products starting with A
  const productsStartingWithA = products.filter((item) =>
    item.name.toLowerCase().startsWith("a")
  );

  // 5. Top 3 expensive products
  const topThree = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // 6. Above Average / Below Average
  const total = products.reduce((sum, item) => sum + item.price, 0);

  const average = total / products.length;

  const averageProducts = products.map((item) => ({
    ...item,
    status: item.price > average ? "Above Average" : "Below Average",
  }));

  return (
    <div>

      <h1>Product Array Practice</h1>

      <h2>1. Low to High</h2>
      {lowToHigh.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price}
        </p>
      ))}

      <hr />

      <h2>2. Products Above 45000</h2>
      {expensiveProducts.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price}
        </p>
      ))}

      <hr />

      <h2>3. Prices Increased by 10%</h2>
      {increasedPrices.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price}
        </p>
      ))}

      <hr />

      <h2>4. Products Starting with A</h2>
      {productsStartingWithA.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price}
        </p>
      ))}

      <hr />

      <h2>5. Top 3 Expensive Products</h2>
      {topThree.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price}
        </p>
      ))}

      <hr />

      <h2>6. Above Average / Below Average</h2>
      <p>Average Price: Rs. {average}</p>

      {averageProducts.map((item) => (
        <p key={item.id}>
          {item.name} - Rs. {item.price} - {item.status}
        </p>
      ))}

    </div>
  );
}

export default App;
