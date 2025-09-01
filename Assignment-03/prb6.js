/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
var rate = 0.05;
var currentSallery= startingSalary * Math.pow(1 +rate ,experience);
console.log(currentSallery.toFixed(2));
