// for(let i=0; i <=10;i++){
// console.log(i);
// }

// for(let i = 1 ; i <=20;){
// console.log(i);
// }


// let arr = [10,20,30,40,50]
// for(let i = 0; i < arr.length ;i++){
//     console.log(arr[i]);
    
// }

// let arr = [{"name" : "Amin","age" : 20},
//     {"name" : "Madhav" , "Age" : 21},
//     {"name" : "Kartik","Age" : 19}]

// for(let i = 0; i <arr.length;i++){
//     console.log(arr[i].name);
    
// }


// for(let i = 10; i >=1;i--){
//     console.log(i);
    
// }

// let  i = 10
// while(i>=1){
//     console.log(i);
//     i--
    
// }

// let i = 1

// do{
// console.log(i);
// i++

// }while(i ==10)



// let obj = {
//     "name" : "Eskills",
//     "age" : 10,
//     "is_admin" : false
// }
// let result  = Object.entries(obj)
// console.log(result);
// for(let i = 0; i <result.length;i++){
//     console.log(result[i][0], result[i][1]);
    
// }

// let result  = Object.values(obj)
// console.log(result);
// for(let i = 0; i < result.length;i++){
//     console.log(result[i]);
// }


const students = [
    {
        id: 1,
        name: "Amit",
        age: 21,
        city: "Barwani",
        course: "Full Stack",
        marks: 85,
        fees: 15000,
        isPlaced: true
    },
    {
        id: 2,
        name: "Rahul",
        age: 22,
        city: "Indore",
        course: "Data Science",
        marks: 72,
        fees: 20000,
        isPlaced: false
    },
    {
        id: 3,
        name: "Priya",
        age: 20,
        city: "Barwani",
        course: "Full Stack",
        marks: 92,
        fees: 15000,
        isPlaced: true
    },
    {
        id: 4,
        name: "Neha",
        age: 23,
        city: "Khargone",
        course: "Graphic Designing",
        marks: 65,
        fees: 12000,
        isPlaced: false
    },
    {
        id: 5,
        name: "Rohit",
        age: 21,
        city: "Indore",
        course: "Data Science",
        marks: 88,
        fees: 20000,
        isPlaced: true
    },
    {
        id: 6,
        name: "Sneha",
        age: 19,
        city: "Barwani",
        course: "Video Editing",
        marks: 78,
        fees: 10000,
        isPlaced: false
    },
    {
        id: 7,
        name: "Karan",
        age: 24,
        city: "Dhar",
        course: "Full Stack",
        marks: 55,
        fees: 15000,
        isPlaced: false
    },
    {
        id: 8,
        name: "Anjali",
        age: 22,
        city: "Indore",
        course: "Graphic Designing",
        marks: 95,
        fees: 12000,
        isPlaced: true
    },
    {
        id: 9,
        name: "Vikas",
        age: 20,
        city: "Khargone",
        course: "Video Editing",
        marks: 68,
        fees: 10000,
        isPlaced: false
    },
    {
        id: 10,
        name: "Pooja",
        age: 21,
        city: "Barwani",
        course: "Data Science",
        marks: 82,
        fees: 20000,
        isPlaced: true
    }
];

// Q1. Loop ka use karke sabhi students ke names print karo.

// for(let i = 0 ; i < students.length; i++){
//     console.log(students[i].name);   
// }

// Q2. Sabhi students ki age print karo.

// for(let i = 0; i < students.length; i++){
//     console.log(students[i].age);
    
// }

// Q3. Sabhi students ke names aur cities print karo.

// for(let i = 0; i < students.length; i++){
//     console.log(students[i].name, students[i].city);
    
// }

// Q4. Total students count karo.

// let count = 0

// for(let i = 0; i < students.length ; i++){
//     count +=1
// }
// console.log("Count = ",count);

// Q5. Un students ke names print karo jinki age 21 se zyada hai.

// for(let i = 0 ; i < students.length ; i++){
//     if(students[i].age > 21){
//         console.log(students[i].name);
        
//     }
// }

// Q6. Sirf Barwani city ke students ki details print karo.

// for(let i = 0 ; i <students.length ; i++){
//     if(students[i].city === "Barwani"){
//         console.log(students[i]);
        
//     }
// }

// Q7. Sirf Full Stack course ke students ke names print kar

// for(let i = 0 ; i < students.length ; i++){
//     if(students[i].course === "Full Stack"){
//         console.log(students[i].name);
        
//     }
// }
// Q8. Un students ko print karo jinke marks 80 se zyada hain.

// for(let i = 0 ; i < students.length; i ++){
//     if(students[i].marks > 80){
//         console.log(students[i].name, students[i].marks);
        
//     }
// }

// Q9. Un students ko print karo jo placed hain.

// for(let i = 0 ; i < students.length ; i ++){
//     if(students[i].isPlaced){
//         console.log(students[i].name);
        
//     }
// }

// Q10. Un students ko print karo jo placed nahi hain.

// for(let i = 0 ; i < students.length ; i ++){
//     if(!students[i].isPlaced){
//         console.log(students[i].name);
        
//     }
// }

// Q11. Sabhi students ke total marks calculate karo.

// let totalMarks = 0
// for(let i = 0; i < students.length ;i++){
//     totalMarks = totalMarks + students[i].marks
// }
// console.log(totalMarks);


// Q12. Sabhi students ki total fees calculate karo.


// let totalFees = 0
// for(let i = 0; i < students.length ;i++){
//     totalFees = totalFees + students[i].fees
// }
// console.log(totalFees);

// Q13. Students ke marks ka average calculate karo.

// let total = 0

// for(let i = 0 ; i <  students.length ; i ++){
//     total = total + students[i].marks
// }

// let avg = total/students.length
// console.log(avg);

// Q14. Sabse zyada marks wale student ka naam find karo.

// let highestMarks = students[0].marks
// let highestStudent = students[0].name

// for(let i = 1 ; i < students.length; i++){
// if(students[i].marks > highestMarks){
//     highestMarks = students[i].marks
//     highestStudent = students[i].name
// }
// }

// console.log("Student",highestStudent, "Marks",highestMarks);


// Q15. Sabse kam marks wale student ka naam find karo.

// let lowestMarks = students[0].marks
// let lowestStudent = students[0].name

// for(let i = 1 ; i < students.length; i++){
// if(students[i].marks < lowestMarks){
//     lowestMarks = students[i].marks
//     lowestStudent = students[i].name
// }
// }

// console.log("Student",lowestStudent, "Marks",lowestMarks);


// 16. Har course mein kitne students hain, count karo.
// 17. Kitne students ki age 20 se kam hai?
// 18. Sabhi students mein se highest fees pay karne wale student ka naam find karo.
// 19. Placed aur non-placed students ki alag-alag counting karo.
// 20. Ek naya array banao jisme sirf un students ke names hon jinke marks 75 se zyada hain. Isme push() aur loop ka use karo.