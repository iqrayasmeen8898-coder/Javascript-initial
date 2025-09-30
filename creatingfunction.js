function getMilk( money) { 
console.log("leave House");
console.log("move right");
console.log("move right");
console.log("move right");
console.log("move  down");
console.log("move down");
console.log("move down");
console.log("move down");
console.log("buy milk");
console.log("buy" + calBottels(money , 1.5) + "bottels of milk")
console.log("buy milk");
console.log("buy milk");
console.log("buy milk");
console.log("move left");
console.log("move left");
console.log("move left");
console.log("Enter House");
return money % 1.5 ;
}
 function calBottels(startingmoney , costperbottels) {
    var numberofBottels = Math.floor(startingmoney / costperbottels)
    return numberofBottels;
 }
 var change = getMilk(4);
 console.log (change);
