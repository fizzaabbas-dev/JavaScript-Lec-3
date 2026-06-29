
// Logical operator
// AND OR NOT
// AND Operator
let age=30;
let provience = "Punjab";
if(age>20 && provience =="Punjab"){
    console.log("You're eligible for this scheme");
}
// OR Operator
let domicile= "Lahore";
let teamAddress= "Punjab";
if(domicile=="Lahore" || teamAddress =="KPK"){
    console.log("You're eligible for this scheme");
}
// NOT Operator
let islightON= true;
if(islightON!=true){
    console.log("Light is OFF");
}
let friendAge=prompt("Enter your friends age")
friendAge = Number(friendAge);
// Type cast in While loop
while(friendAge <=0);{
friendAge = prompt("Please enter a valid age");
friendAge = Number(friendAge);}
// for loop
for(let i=0;i<5;i++);{
console.log("Hello World!");
}
// Convert for loop into while loop
let i=0;
while(i<5){
    console.log("Hello Fatima!");
    i = i+1;
}
// Function = Set of statements
function greet(){
    console.log("Fizza");

}
greet();
// Calculate Percentage using Function
function percentage(){
let obtMarks = prompt("Enter your obtained marks");
let totalMarks= prompt("Enter your total marks");
let percentage = (obtMarks/totalMarks)*100;

obtainMarks = Number(obtMarks);
totalMarks = Number(totalMarks);
console.log(percentage);
}
percentage();

