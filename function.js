// function greet(){
//     console.log("Hello I am function");
    
// }
// greet()
// greet()
// greet()
// greet()
// greet()
// greet()
// greet()
// greet()


// function calculator(a,b){
//     console.log(a + b);
    
// }
// calculator(10,20)

// const calculator  = function(a,b){
//     console.log(a + b);
    
// }
// calculator(20,30)

// const calculator = (a,b)=> console.log(a + b);
// calculator(30,50)

// setTimeout(function(){
//     console.log("Hello eskills");
    
// },3000)
// IIFE

// let greet = function(){
//     console.log("Hello eskills");
// }()


// let calculator =(s,a,b)=>{
// if(s === "+"){
//     return a + b
// }
// else if(s === "-"){
//     return a - b
// }
// else if(s === "*"){
//     return a * b
// }
// else if(s === "/"){
//     return a + b
// }else{
//     console.log("Invalid symbol");
    
// }
// }
// let result = calculator("*",20,30)
// console.log(result);


// console.log(a);
// const a = 20

// greet()
// function greet(){
//     console.log("hello");
   
// }

// const greet = ()=>{
//     console.log("hellloooo");
    
// }


const students = [
    { id: 1, name: "Rahul", age: 21, marks: 85, city: "Indore", course: "JavaScript" },
    { id: 2, name: "Priya", age: 22, marks: 92, city: "Bhopal", course: "React" },
    { id: 3, name: "Aman", age: 20, marks: 65, city: "Indore", course: "JavaScript" },
    { id: 4, name: "Sneha", age: 23, marks: 78, city: "Delhi", course: "Python" },
    { id: 5, name: "Karan", age: 21, marks: 45, city: "Bhopal", course: "React" },
    { id: 6, name: "Neha", age: 22, marks: 95, city: "Indore", course: "Python" },
    { id: 7, name: "Arjun", age: 24, marks: 55, city: "Delhi", course: "JavaScript" },
    { id: 8, name: "Pooja", age: 20, marks: 88, city: "Bhopal", course: "React" },
    { id: 9, name: "Vikas", age: 23, marks: 35, city: "Indore", course: "Python" },
    { id: 10, name: "Anjali", age: 21, marks: 72, city: "Delhi", course: "JavaScript" }
];

// Q1. Ek function banao jo saare students ke names print kare.


// let names = (data)=>{
// for(let i = 0 ; i < data.length; i ++){
//     console.log(data[i].name);   
// }
// }

// names(students)

// Q2. Ek function banao jo total students ki length return kare.

// let totalStudents = (s)=>{
//    let count = 0 
//    for(let i = 0 ; i <s.length ; i ++){
//     count++
//    }
//    return count

// }
// let result = totalStudents(students)
// console.log(result);

// Q3. Ek function banao jo student ka naam parameter mein le aur uska complete data return kare.


// let studentFind = (name)=>{
// for(let i = 0; i < students.length; i++){
//     if(students[i].name === name ){
//         return students[i]
//     }else{
//        return "Student not found"
        
//     }
// }
// }

// let result = studentFind("aran")
// console.log(result);

// Q4. Ek function banao jo sirf Indore ke students return kare.

// let indoreStudents = ()=>{
//     let arr = []
// for(let i = 0 ; i < students.length; i ++){
//     if(students[i].city === "Indore")
//         arr.push(students[i])
// }
// return arr
// }
// let result  = indoreStudents()
// console.log(result);


// Q5. Ek function banao jo student ke marks check kare. Agar marks 40
//  ya usse zyada hain toh Pass, otherwise Fail return kare.

// let studentResult = (name)=>{
//     for(let i = 0; i < students.length; i ++){
//         if(students[i].name === name){
//             if(students[i].marks >= 40){
//                 return "Pass"
//             }else{
//                 return "Fail"
//             }
//         }

//     }

// }

// let result = studentResult("Vikas")
// console.log(result);
