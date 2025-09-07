

// Challenge 1: Student Scores
let allScores = [
  [99, 100, 98],   // Sarjenka: super high scores
  [75, 78, 72],    // Saul: mediocre scores
  [61, 59, 62]     // Piel: barely not failing
];


console.log("All Scores:", allScores);  // Log the entire 2D array
console.log("Sarjenka's Scores:", allScores[0]);  // Accessing Sarjenka's scores
console.log("Saul's Scores:", allScores[1]);  // Accessing Saul's scores
console.log("Piel's Scores:", allScores[2]);  // Accessing Piel's scores


// Challenge 2: Theater Seating
let theaterSeating = [  
  ["A1", "A2", "A3", "A4"], // Row A
  ["B1", "B2", "B3", "B4"], // Row B
  ["C1", "C2", "C3", "C4"]  // Row C
];

console.log("Theater Seating:", theaterSeating);
console.log("First Row Seats:", theaterSeating[0]);
console.log("Seat B3:", theaterSeating[1][2]);  // Accessing seat in second row, third column
console.log("Seat C4:", theaterSeating[2][3]);  // Accessing seat in third row, fourth column


// Challenge 3: Contact List
let contactsList = [
  ["Sarjenka", "sarjenka5000@starnet.gx", "555-9999"],
    ["Saul", "saulyworld@bubub.gx", "555-1234"]
];

console.log("Contacts List:", contactsList); // Log the entire contacts list
console.log("First Contact:", contactsList[0]);
console.log("Second Contact's Email:", contactsList[1][1]); // Accessing email of second contact
console.log("First Contact's Phone:", contactsList[0][2]); // Accessing phone of first contact
