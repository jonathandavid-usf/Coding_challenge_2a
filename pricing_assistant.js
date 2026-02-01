let productName = "Laptop Case"
let costperUnit = 29.99
let basePrice = 59.99
let discountRate = 0.10
let salesTaxRate = 0.07
let fixedMonthlyCost = 99.99

let discountedPrice = basePrice * (1 - discountRate)
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate)
let profitPerUnit = finalPriceWithTax - costperUnit
let breakEvenUnits = Math.ceil(fixedMonthlyCost / profitPerUnit)
let isProfitablePerUnit = profitPerUnit > 0

console.log("Product Name:", productName)
console.log("Discounted Price:", discountedPrice.toFixed(2))
console.log("Final Price with Tax:", finalPriceWithTax.toFixed(2))
console.log("Profit per Unit:", profitPerUnit.toFixed(2))
console.log("Break-Even Units:", breakEvenUnits)
console.log("Is Profitable per Unit:", isProfitablePerUnit)
