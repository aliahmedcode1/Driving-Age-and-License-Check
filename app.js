var age = +prompt("Enter your age");
var license = prompt("Do you have a driving license? \nyes \nno");

if (age >= 18 && license === "yes") {
    console.log("You are eligible to drive.");

} else if (age < 18 && license === "yes") { 
    console.log("You are not eligible to drive due to age.");

} else if (age >= 18 && license === "no") {
    console.log("You are not eligible to drive due to lack of license.");

} else if (age < 18 && license === "no") { // 
    console.log("You are not eligible to drive due to both age and lack of license.");
}