let fridge={
    coldDrink:"1L",
    snacks:"chips"
}
// referce type :obj,arrays
// shallow copy
let refridderator=fridge; 
refridderator.coldDrink="0.5L"
console.log(fridge)

// value type:primitive
let money =1000;
let copyMoney=money;
copyMoney=500
console.log(money)



