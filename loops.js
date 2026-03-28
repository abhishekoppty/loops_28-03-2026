//Driving License Eligibility – Check ages from 16 to 25 and print who is eligible for a driving license (age ≥ 18).

for (let age = 16; age<=25; age++){
    if (age >=18 ){
        console.log("Age " + age , " is eligible for driving license");
    } else{
        console.log("Age " + age , " is  not eligible for driving license");
    }
}
console.log("\n");

//Rain Weather Alert System – Loop through 7 days rainfall values and print 'Heavy Rain Alert' if rain > 50mm.

let rainfall = [25, 55, 10, 60, 90, 40, 20];

for (let i = 0; i < rainfall.length; i++) {
    if (rainfall[i] > 50) {
        console.log("Day " + (i + 1) , ": Heavy Rain Alert");
    } else {
        console.log("Day " + (i + 1) , ": Normal Rain");
    }
}
console.log("\n");

//Student Grading System – Loop through 10 student marks and assign grades (A, B, C, Fail).

let marks = [ 45, 18, 7, 90, 80, 69, 95, 88, 34, 92];

for(let i = 0; i < marks.length; i++){
    if (marks[i] >=85){
        console.log("Student" + (i+ 1) , ": Grade A");
    } else if (marks[i] >= 65){
        console.log("Student" + (i + 1) , ":Grade B");
    } else if (marks[i] >= 50 ) {
        console.log("Student" + (i+1) , ":Grade C");
    } else if (marks[i] >= 35) {
        console.log("Student" + (i+1) , ":Grade D");
    } else {
        console.log("Student" + (i+1) , ":Fail");
    }
}
console.log("\n");

//Temperature Monitoring System – Check hourly temperature readings and print weather status
let temp = [10, 5, 42, 34, 30, 22, 18, 7, 37, 38];

for (let i = 0; i < temp.length; i++) {
    if (temp[i] >= 35) {
        console.log("Hour " + i + ": " + temp[i] + "°C - Hot");
    } else if (temp[i] >= 25) {
        console.log("Hour " + i + ": " + temp[i] + "°C - Warm");
    } else if (temp[i] >= 15) {
        console.log("Hour " + i + ": " + temp[i] + "°C - Mild");
    } else {
        console.log("Hour " + i + ": " + temp[i] + "°C - Cold");
    }
}
console.log("\n");

//ATM Withdrawal Attempts – Allow a user 3 attempts to enter the correct PIN using a loop.
let correctPIN = "1234";
let maxAttempts = 3;
let enteredPin = ["1111" , "0000", "1234"];

for (let attempt = 0; attempt <= maxAttempts; attempt++) {

    if (enteredPin[attempt] === correctPIN) {
        console.log("PIN correct! Access granted.");
        break; 
    } else {
        console.log("Incorrect PIN.");
        
        if (attempt === maxAttempts - 1) {
            console.log("ATM blocked. Too many incorrect attempts!");
        }
    }
}
console.log("\n");

//Traffic Signal Simulation – Repeat traffic signals 5 times: Red → Stop, Yellow → Ready, Green→ Go.
const signals = ["Red → Stop", "Yellow → Ready", "Green → Go"];

for (let i = 0; i < 5; i++) { 
  for (let signal of signals) {
    console.log(signal);
  }
}
console.log("\n");

//Electricity Bill Units Check – Classify monthly units into Low, Medium, or High usage.

let monthlyUnits = [100, 56, 350, 75, 293];

for (let i = 0; i < monthlyUnits.length; i++) {
  let units = monthlyUnits[i];

  if (units <= 100) {
    console.log("Month " + (i + 1) + ": " + units + " units Low Usage");
  } else if (units <= 300) {
    console.log("Month " + (i + 1) + ": " + units + " units Medium Usage");
  } else {
    console.log("Month " + (i + 1) + ": " + units + " units High Usage");
  }
}
console.log("\n");

//Employee Attendance Tracker – Check 30 days attendance and count present and absent days
let attendance = ["P", "A", "A", "P", "P", "P", "A", "A", "P", "P", "P", "P", "P", "P", "A", "P","P",
                  "P", "A", "P", "P", "A", "P", "P", "P", "P", "P", "P", "P", "P"];

let presentCount = 0;
let absentCount = 0;

for (let i = 0; i < attendance.length; i++) {
  if (attendance[i] === "P") {
    presentCount++;
  } else if (attendance[i] === "A") {
    absentCount++;
  }
}
console.log("Total Present Days: " + presentCount);
console.log("Total Absent Days: " + absentCount);

console.log("\n");

//Bus Seat Booking System – Loop through 10 seats and print 'Booked' or 'Available'.

let totalSeats = 10;
let seatStatus = ["Booked", "Available", "Available", "Booked", "Available", 
                  "Booked", "Available", "Available", "Booked", "Available"];

for (let seat = 0; seat < totalSeats; seat++) {

    if (seatStatus[seat] === "Booked") {
        console.log("Seat " + (seat + 1) + ": Booked");
    } else {
        console.log("Seat " + (seat + 1) + ": Available");
    }
}
console.log("\n");

//Online Order Processing – Process 10 orders and print 'Processing Order #1… Order #10'.
let totalOrders = 10;

for (let order = 1; order <= totalOrders; order++) {
    console.log("Processing Order #" + order + "…");
}
console.log("\n");









