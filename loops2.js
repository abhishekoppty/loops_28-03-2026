let totalStudents = 20;
let marks = [87, 40, 95, 74, 66, 69, 90, 94, 35, 84, 74, 56, 93, 64, 89, 88, 67, 87, 56, 90];
let total = 0;
let highest = marks[0];
let lowest = marks[0];

for (let i = 0; i < totalStudents; i++) {
    total = total + marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }
}
let avg = total / totalStudents;
console.log("Avg Marks: " + avg);
console.log("Highest Marks: " + highest);
console.log("Lowest Marks: " + lowest);

console.log("\n");

let line = ""; 

for (let i = 1; i <= 5; i++) {
    line = line + i;       
    console.log(line); 
}

