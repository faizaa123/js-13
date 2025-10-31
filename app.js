// 1
let now = new Date();
document.write(`Current Date and Time: ${now}<br><br>`);

// 2
let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
let currentMonth = months[new Date().getMonth()];
document.write(`Current Month: ${currentMonth}<br><br>`);

// 3
let days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
let dayName = days[new Date().getDay()];
document.write(`Today is: ${dayName}<br><br>`);

// 4
let day = new Date().getDay();
document.write(`${(day === 0 || day === 6) ? "It's Fun day!" : "It's a working day."}<br><br>`);

// 5
let date = new Date().getDate();
document.write(`${(date < 16) ? "First fifteen days of the month" : "Last days of the month"}<br><br>`);

// 6
let minutesSince = new Date().getTime() / (1000 * 60);
document.write(`Minutes since midnight, Jan 1, 1970: ${minutesSince.toFixed(2)}<br><br>`);

// 7
let hours = new Date().getHours();
document.write(`${(hours < 12) ? "It's AM" : "It's PM"}<br><br>`);

// 8
let laterDate = new Date(2020, 11, 31);
document.write(`Later Date: ${laterDate}<br><br>`);

// 9
let ramadanStart = new Date("June 18, 2015");
let todayDate = new Date();
let daysPassed = Math.floor((todayDate - ramadanStart) / (1000 * 60 * 60 * 24));
document.write(`${daysPassed} days have passed since 1st Ramadan, 2015<br><br>`);

// 10
let refDate = new Date();
let beginning2015 = new Date("Jan 1, 2015");
let secondsElapsed = Math.floor((refDate - beginning2015) / 1000);
document.write(`Seconds elapsed since beginning of 2015: ${secondsElapsed}<br><br>`);

// 11
let current = new Date();
let newTime = new Date(current);
newTime.setHours(current.getHours() + 1);
document.write(`Current Date: ${current}<br>1 Hour Ahead: ${newTime}<br><br>`);

// 12
let currentDate = new Date();
currentDate.setFullYear(currentDate.getFullYear() - 100);
document.write(`Date 100 years back: ${currentDate}<br><br>`);

// 13
let age = prompt("Enter your age:");
let currentYear = new Date().getFullYear();
let birthYear = currentYear - age;
document.write(`Your birth year is: ${birthYear}<br><br>`);

// 14
let customerName = "Faiza Ali";
let currentMonth2 = "October";
let numberOfUnits = 410;
let chargesPerUnit = 16;
let latePaymentSurcharge = 350;
let netAmount = numberOfUnits * chargesPerUnit;
let grossAmount = netAmount + latePaymentSurcharge;

document.write(`
  <h3>K-Electric Bill</h3>
  Customer Name: ${customerName}<br>
  Month: ${currentMonth2}<br>
  Number of Units: ${numberOfUnits}<br>
  Charges per Unit: ${chargesPerUnit}<br><br>
  Net Amount Payable (within Due Date): ${netAmount.toFixed(2)}<br>
  Late Payment Surcharge: ${latePaymentSurcharge.toFixed(2)}<br>
  Gross Amount Payable (after Due Date): ${grossAmount.toFixed(2)}<br>
`);
