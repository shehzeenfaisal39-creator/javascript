var mathsmarks= + prompt("Enter Your Maths Marks")
var engmarks= + prompt("Enter Your English Marks")
var islmarks= + prompt("Enter Your Islamiat Marks")
var chemmarks= + prompt("Enter Your Chemistry Marks")
var phymarks= + prompt("Enter Your Physics Marks")
var urdumarks= + prompt("Enter Your Urdu Marks")



if (islmarks > 50 || islmarks < 0) {
  alert("Invalid input! Islamiat marks must be between 0 and 50.");
} else if (
  mathsmarks > 100 || mathsmarks < 0 ||
  engmarks > 100 || engmarks < 0 ||
  chemmarks > 100 || chemmarks < 0 ||
  phymarks > 100 || phymarks < 0 ||
  urdumarks > 100 || urdumarks < 0
) {
  alert("Invalid input! All other subjects must be between 0 and 100.");
}

var totalmarks=550
var obtainmarks= mathsmarks+islmarks+engmarks+chemmarks+phymarks+urdumarks
var percentage=(obtainmarks/totalmarks)*100
var roundoff= percentage.toFixed(2)
console.log( "Your percentage is" ,roundoff);

if (mathsmarks<40) {
  console.log("You are failed in maths");
  
}
 if (engmarks<40) {
  console.log("You are failed in English");
  
}
 if (chemmarks<40) {
  console.log("You are failed in Chemistry");
  
} 
 if (urdumarks<40) {
  console.log("you are failed in Urdu");
  
} 

if (islmarks<20) {
  console.log("You are failed in islamiat");
  
} 

if (phymarks<40) {
  console.log("you are failed in physics");
  
}
 
if (percentage>=80) {
  console.log("Congratulations, you did an amazing job \nYou have acheived A-One (A+)");

} else if (percentage>=70) {
  console.log("Good \n You have acheived A grade");
  
} else if (percentage>=60) {
  console.log("You have potential you can do it \nYou have scored B grade");
  
} else if (percentage>=50) {
 console.log("Work hard \n You have scored C grade");
 
} else if (percentage>=40) {
  console.log("You need to work harder to improve \nYou have scored D grade");
  
}else if (percentage>=0) {
  console.log("You are failed");
  
}