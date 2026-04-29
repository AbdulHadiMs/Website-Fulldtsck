/*

let teaCollection = []
let tea 

do {
    tea = prompt(`Enter your favourite tea (type "stop" to finish)`)

    if (tea !== "stop"){
        teaCollection.push(tea)
    }
} while (tea !== "stop");
_____________________________________________________________________________
let total = 0;
let i = 1

do{
    total += i;
    i++;
}while(i < 4)
console.log(total);
_____________________________________________________________________________
let numbers = [2, 4, 6] ;
let multipliedNumbers = [];

for (let i = 0; i < numbers.length; i++) {
    multipliedNumbers.push(numbers[i] * 2)
}
console.log(multipliedNumbers);
_____________________________________________________________________________
myTeas = ["green tea", "black tea", "chai", "oolong tea"];
selectedTeas = [];

for (let i = 0; i < myTeas.length; i++) {
    if(myTeas[i]==="chai"){
        break;
    }
    selectedTeas.push(myTeas[i]);
}
console.log(selectedTeas);
_____________________________________________________________________________
let cities = ["London", "New York", "Paris", "Berlin"];
let visitedCities = [];

for (let i = 0; i < cities.length; i++) {
    if(cities[i] === "Paris"){
        continue;
    }
    visitedCities.push(cities[i])
}
console.log(visitedCities);
_____________________________________________________________________________
let numbers = [1,2,3,4,5];
let smallNumbers = [];
for (const num of numbers) {
    if (num === 4) {
        break;
    }
    smallNumbers.push(num)
}
console.log(smallNumbers);
_____________________________________________________________________________
let teas = ["chai", "green tea", "herbal tea", "black tea"];
let preferredTeas = [];

for (const t of teas) {
    if (t === "herbal tea") {
        continue
    }
    preferredTeas.push(t)
}
console.log(preferredTeas);
_____________________________________________________________________________
let citiesPopulation = {
 "London": 8900000,
 "New York": 8400000,
 "Paris": 2200000,
 "Berlin": 3500000
};
let cityPopulations = {};

// console.log(Object.values(citiesPopulation));
for (const city in citiesPopulation) {
 cityPopulations[city] = citiesPopulation[city]
}
console.log(cityPopulations);
_____________________________________________________________________________
let worldCities = {
   "Sydney": 5000000,
   "Tokyo": 9000000,
   "Berlin": 3500000,
   "Paris": 2200000
};

let largeCities = {};

for (const city in worldCities) {
   if(worldCities[city] < 3000000){
       continue;
   }
   largeCities[city] = worldCities[city];
}
console.log(largeCities);
_____________________________________________________________________________
let cities = ["Berlin", "Tokyo", "Sydney", "Paris"]
let traveledCities = []
cities.forEach(city => {
    if(city === "Sydney"){
        return
    }
    traveledCities.push(city)
});
console.log(traveledCities);
_____________________________________________________________________________
let array = [2, 5, 7, 9];
let doubledNumbers = [];
array.forEach(function(num) {
    if(num !==7){
        num *= 2
    }else{
        return
    }
    doubledNumbers.push(num)
});
console.log(doubledNumbers);
_____________________________________________________________________________
_____________________________________________________________________________
let teas = ["chai", "green tea", "black tea", "jasmine tea", "herbal tea"]
let shortTeas = []
for (const tea of teas) {
    if(tea.length > 10 ){
        continue;
    }
    shortTeas.push(tea);
}
console.log(shortTeas);
_____________________________________________________________________________

*/
