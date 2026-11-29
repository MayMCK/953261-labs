// 953261 Lab 2 — Kad Café daily report
// Run:  npm start
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { menuLine, orderTotal, averageOrder } from "./src/cafe.js";
import { cheapDrinks } from "./src/cafe.js";
console.log("=== Kad Café menu ===");
menu.forEach((item) => console.log(menuLine(item)));

console.log("\n=== Today's orders ===");
// TODO (Part D): print one line per order, e.g.  "A001 Mint — 160 THB"
orders.forEach((order)=>{
    console.log(`${order.id} ${order.customer} -- ${orderTotal(order,menu)} THB`)
})
console.log("\n=== Summary ===");
// TODO (Part D): print the number of orders, the total sales and the average order.
console.log(`Orders: ${orders.length}`)

export function calculateTotalSales(){
let totalSales = 0;
orders.forEach((order)=>{
    totalSales = orderTotal(order,menu)+ totalSales;
});
return totalSales;
}
console.log(`Total sales: ${calculateTotalSales()} THB`);
console.log(`Average Order: ${averageOrder(orders,menu)} THB`)
// TODO (Part D): print the result of your own function (see the lab sheet).
console.log(`--Cheap Drink(s): ${cheapDrinks(menu, 50)}--`)