// 953261 Lab 2 — Kad Café data functions
// Rules for this file:
//   • Use array methods (map, filter, find, reduce, some, ...). No for / while loops.
//   • Never change (mutate) the arrays or objects you are given — return new ones.
//   • Each function must RETURN its result. Run `npm test` after every task.

// Task 1 — map
import { menu } from "../data/menu.js";
// Return an array of item names, in menu order.
// menuNames(menu) → ["Thai Iced Tea", "Americano", ...]
export function menuNames(menu) {
  // TODO
  return menu.map((item)=>item.name);
}

// Task 2 — filter
// Return only the items whose `available` is true.
export function availableItems(menu) {
  // TODO
  return menu.filter(item=>item.available);
}

// Task 3 — find
// Return the item with this id, or undefined if there is none.
// findItem(menu, "F01") → { id: "F01", name: "Khao Soi", ... }
export function findItem(menu, id) {
  // TODO
  return menu.find((item)=>item.id===id);
}

// Task 4 — filter + map
// Return the NAMES of the available items in one category.
// availableIn(menu, "dessert") → ["Mango Sticky Rice", "Coconut Ice Cream"]
export function availableIn(menu, category) {
  // TODO
  return menu.filter(item=>item.category===category&&item.available).map(item=>item.name);
}

// Task 5 — template literal + destructuring
// Return one line of text for the menu board:
//   "Thai Iced Tea — 45 THB"
//   "Butterfly Pea Soda — 50 THB (sold out)"     ← when available is false
// Hint: start with  const { name, price, available } = item;
export function menuLine(item) {
  // TODO
  const {name,price,available}=item;
  if (!item.available){
  return `${item.name} — ${item.price} THB (sold out)`
}
  else {return `${item.name} — ${item.price} THB`}
}
// Task 6 — spread
// Return a NEW item with the price reduced by `percent`, rounded to a whole baht.
// The original item must not change.
// withDiscount({ ..., price: 45 }, 10) → { ..., price: 41 }   (45 × 0.9 = 40.5 → 41)
export function withDiscount(item, percent) {
  // TODO
  return{
    ...item,
    price: Math.round(
      item.price*(100-percent)/100),
  };
}

// Task 7 — reduce + find
// Return the total price of one order in baht.
// Each line costs  (price of that menu item) × qty.
// orderTotal(orders[0], menu) → 160   (2 × 45 + 1 × 70)
export function orderTotal(order, menu) {
  // TODO
  return order.items.reduce((sum, line) => {
    const item = menu.find((menuItem) => menuItem.id === line.menuId);
    const price = item ? item.price : 0;
    return sum + price * line.qty;
  }, 0);
  
}

// Task 8 — map + reduce   (this is quiz Q10 again!)
// Return the average order total, rounded to 2 decimal places.
// Return 0 when there are no orders.
export function averageOrder(orders, menu) {
  // TODO
  if (!orders||orders.length===0){return 0;}
  const totals = orders.map((order) =>
    order.items.reduce((sum, line) => {
      const item = menu.find((menuItem) => menuItem.id === line.menuId);
      const price = item ? item.price : 0;
      return sum + price * line.qty;
    }, 0)
  );
  const allTotal = totals.reduce((sum, total) => sum + total, 0);
  return Number((allTotal / orders.length).toFixed(2));
}

// ───────────── Stretch (optional) ─────────────

// Task 9 — return the NAME of the item with the highest total quantity sold.
export function bestSeller(orders, menu) {
  // TODO
    const qtyById = orders.reduce((acc, order) => {
    (order.items || []).reduce((_, item) => {
      acc[item.menuId] = (acc[item.menuId] || 0) + item.qty;
      return acc;
    }, acc);
    return acc;
  }, {});
  const sortedIds = Object.keys(qtyById).sort((a, b) => qtyById[b] - qtyById[a]);
  const topId = sortedIds[0];
/*OBject.keys(qtyById) takes an object, and returns an array of  
its property names (property names are keys, the qty are the values)
(in this casem keys: D01, F01.. qty: 7, 3...)
Then, the .sort will sort the array by qty.*/
  const matchedItem = menu.find((item) => item.id === topId);
  return matchedItem ? matchedItem.name : null;
  
   }

// Task 10 — group item names by category:
// { drink: ["Thai Iced Tea", ...], food: [...], dessert: [...] }
export function namesByCategory(menu) {
  // TODO
  return menu.reduce((grouped, item) => {
    const category = item.category;
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(item.name);
    return grouped;
  }, {});
}

//This is for Part D:
export function cheapDrinks(menu, maxPrice){
  //returns list of drinks cheaper than maxPrice baht.
const allDrinks = menu.filter((items)=>items.category==="drink").filter((items)=>items.price<=maxPrice);
console.log(allDrinks);
allDrinks.sort((a,b)=>a.price-b.price);
return allDrinks.map((item)=>item.name);
}
