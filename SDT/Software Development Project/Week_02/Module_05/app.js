var test = "hello world";

console.log(test);
console.log(typeof test);

// parseFloat parseInt

var num = "12.5";
var num1 = 15;

var res = parseFloat(num) + num1;

console.log(res);

var status = "rain";

if (status == "rain") {
  console.log("Take umbrella");
} else if (status == "cloudy") {
  console.log("May need umbrella");
} else {
  console.log("It is a sunny day");
}

// array

var friends = ["Hero", 5, res, { name: "jhon" }, ["rohim", "korim"]];
console.log(friends);
console.log(friends.length);
console.log(typeof friends);
console.log(friends[3].name)


console.log(friends)