/*

function makeTea(typeOfTea){    
    return `Making ${typeOfTea}`;
}
let teaOrder = makeTea("lemon tea")

________________________________________________________________________________________
function orderTea(teaType){
    function confirmOrder(){
        return `order Confirmed for chai`
    }
    return confirmOrder()
}
let orderConfirmation = orderTea("chai");
console.log(orderConfirmation);
________________________________________________________________________________________
const calculateTotal = (price, quantity) => price * quantity
let totalCost = calculateTotal(499,100);
console.log(totalCost);
________________________________________________________________________________________
function makeTea(teaType){
    return teaType;
}
function processTeaOrder(tea){
    return tea('early grey');
}
let order = processTeaOrder(makeTea);
console.log(order);
________________________________________________________________________________________
function createTeaMaker(){
    return function(teatype){
       return `making ${teatype}`;
    };
};

let teaMaker = createTeaMaker();
console.log(teaMaker('green tea'));
________________________________________________________________________________________
________________________________________________________________________________________
*/

function whatAmI(input) {
    const dtype = typeof input;
    return `I'm a ${dtype}`;
}

console.log(whatAmI("hadi"));
