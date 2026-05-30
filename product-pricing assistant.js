let productName= " Blueberry Cake";
undefined
let costPerUnit=10.50;
undefined
let basePrice=15.99;
undefined
let discountRate=0.10; //10%
undefined
let salesTaxRate=0.05; //5%
undefined
let fixedMonthlyRate=2000; //utilities
undefined
let discountedPrice=basePrice * (1-discountRate);
undefined
let finalPriceWithTax= discountedPrice * (1+ salesTaxRate);
undefined
let profitPerUnit= finalPriceWithTax - costPerUnit;
undefined
let breakEvenUnits= Math.ceil(fixedMonthlyCosts/profitPerUnit);
undefined
let isProfitablePerUnit = profitPerUnit > 0; //boolean
undefined
console.log("Product:",productName);

VM4925:1 Product:  Blueberry Cake
undefined
console.log("Discounted Price:", discountedPrice.toFixed(2));
VM4982:1 Discounted Price: 14.39
undefined
console.log("Final price with tax:",finalPriceWithTax.toFixed(2));
VM5062:1 Final price with tax: 15.11
undefined
console.log("Profit per Unit:",profitPerUnit.toFixed(2));
VM5113:1 Profit per Unit: 4.61
undefined
console.log("Break-even units:",breakEvenUnits);
VM5162:1 Break-even units: 434
undefined
console.log("Per-unit profitability:",isProfitablePerUnit);
VM5211:1 Per-unit profitability: true
undefined
