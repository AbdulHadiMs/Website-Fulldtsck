/*

let teaFlavors = ["green tea", "black tea", "oolong tea"]

const firstTea = teaFlavors[0]

console.log(firstTea);



let cities = ["London", "Tokyo", "Paris", "New York"]

const favoriteCity = cities[2]

console.log(favoriteCity);


let teaTypes = ["herbal tea", "white tea", "masala chai"];

teaTypes[1] = "jasmin tea";

console.log(teaTypes);


let citiesVisited = ["Mumbai", "Sydney"]

citiesVisited.push("Berlin")

console.log(citiesVisited);



let teaOrders = ["chai", "iced tea", "matcha", "earl grey"];

const lastOrder = teaOrders.pop();

console.log(lastOrder);




let popularTeas = ["green tea", "oolong tea", "chai" ]

let softCopyTeas = popularTeas;

popularTeas.pop() ;

console.log(popularTeas);
console.log(softCopyTeas);

------------------------------------------------------------
let topCities = ["Berlin", "Singapore", "New York"];

let hardTopCities = [...topCities]
let hardTopCities = topCities.slice()

topCities.pop()


console.log(topCities);
console.log(hardTopCities);



let europeanCities = ["Paris", "Rome"];
let asianCities = ["Tokyo", "Bangkok"];

let worldCities = europeanCities.concat(asianCities);

console.log(worldCities);

let teaMenu = ["masala chai", "oolong tea", "green Tea", "earl grey"]

let menuLength = teaMenu.length
console.log(menuLength);



*/

// let cityBucketList = ["Kyoto", "London", "Cape Town", "Vancouver"];

// let isLondonInList = cityBucketList.includes("London");

function countVowels(str){
    const vowels = "aeiou";
    let count = 0;

    for (let char of str.toLowerCase()){
        if (vowels.includes(char)){
            count++
        }
    }
    return count;
}
let string = "abdUlHAdi"
console.log(countVowels(string));
