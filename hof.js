// let sum = (a,b,func)=>{
//  func()
// return a + b
// }
// let result = sum(10,20,greet)
// console.log(result);

// function greet(){
//     console.log("I am callback");
// }





// forEach

// students.forEach(function(data){
//     console.log(data.name);
    
// })

// map 
// let arr = [10,20,50,,33,11,30,40,]
// let student = arr.map((data)=>{
// return data * 5
// })
// console.log(student);

// let result = arr.filter((data)=>{
// return data > 29
// })
// console.log(result);

// let result = arr.find((data)=>{
//  return data > 30
// })
// console.log(result);

// let result = arr.findIndex((num)=>{
//     return num > 30
// })
// console.log(result);

// let total = arr.reduce((p,c )=>{
//     console.log("P",p, "C",c);
    
// return p + c
// },50)
// console.log(total);

// arr.sort((a,b)=>{
//     return b- a
// })
// console.log(arr);


const students = [
    { id: 1, name: "Aman", age: 21, course: "Full Stack", marks: 85, city: "Indore", fees: 25000 },
    { id: 2, name: "Rohit", age: 22, course: "Data Science", marks: 72, city: "Barwani", fees: 30000 },
    { id: 3, name: "Priya", age: 20, course: "Full Stack", marks: 95, city: "Indore", fees: 25000 },
    { id: 4, name: "Neha", age: 23, course: "Python", marks: 65, city: "Bhopal", fees: 18000 },
    { id: 5, name: "Rahul", age: 21, course: "Data Science", marks: 88, city: "Barwani", fees: 30000 },
    { id: 6, name: "Sneha", age: 22, course: "Python", marks: 91, city: "Indore", fees: 18000 },
    { id: 7, name: "Vikas", age: 24, course: "Full Stack", marks: 55, city: "Bhopal", fees: 25000 },
    { id: 8, name: "Anjali", age: 20, course: "Data Science", marks: 78, city: "Indore", fees: 30000 },
    { id: 9, name: "Karan", age: 23, course: "Python", marks: 82, city: "Barwani", fees: 18000 },
    { id: 10, name: "Pooja", age: 21, course: "Full Stack", marks: 68, city: "Bhopal", fees: 25000 }
];

// A. map() – 5 Questions
// map() ka use existing array ke har element par operation perform karke ek new array banane ke liye hota hai.
// 1. Sabhi students ke names ka ek new array banao.
// 2. Sabhi students ke marks ka ek new array banao.
// 3. Sabhi students ke names ke saath unki age bhi print karne ke liye new array banao. Example: "Aman - 21".
// 4. Sabhi students ke marks mein 5 marks add karo aur new array return karo.
// 5. Sabhi students ke names ko uppercase mein convert karo.


// let result = students.map((data)=> data.name)
// console.log(result);



// let result = students.map((data)=> data.marks)
// console.log(result);


// let result = students.map((data)=> {
//     return `${data.name} - ${data.age}`
// })
// console.log(result);


// let result = students.map((data)=> data.marks + 5)
// console.log(result);


// let result = students.map((data)=> data.name.toUpperCase())
// console.log(result);

// B. filter() – 5 Questions
// filter() condition ke according elements ko select karta hai
//  aur new array return karta hai.
// 1. Un students ko find karo jinke marks 80 se zyada hain.
// 2. Un students ko find karo jinki age 22 ya usse zyada hai.
// 3. Sirf Full Stack course wale students find karo.
// 4. Barwani city ke students find karo.
// 5. Un students ko find karo jinke marks 70 se kam hain.


// let result = students.filter((data)=> {
//     return data.marks > 80
// })
// console.log(result);

// let result = students.filter((data)=> {
//     return data.age >= 22
// })
// console.log(result);

// let result = students.filter((data)=> {
//     return data.course === "Full Stack"
// })
// console.log(result);

// let result = students.filter((data)=> {
//     return data.city === "Barwani"
// })
// console.log(result);

// let result = students.filter((data)=> {
//     return data.marks < 70
// })
// console.log(result);

// C. reduce() – 5 Questions
// reduce() ka use array ke elements ko combine karke ek single value ya result banane ke liye hota hai.
// 1. Sabhi students ke marks ka total calculate karo.
// 2. Sabhi students ki total fees calculate karo.
// 3. Students ki average marks calculate karo.
// 4. Sabse zyada marks kitne hain find karo.
// 5. Sabhi students ki total count calculate karo.
// result = students.reduce((p,c)=>{
// return c.marks + p
// },0)
// console.log(result);


// result = students.reduce((p,c)=>{
// return c.fees + p
// },0)
// console.log(result);

// result = students.reduce((p,c)=>{
// return c.marks + p
// },0)/ students.length
// console.log(result);

// result = students.reduce((p,c)=>{
// return c.marks > p ? c.marks : p
// },0)
// console.log(result);

// let result = students.reduce((count)=>{
// return count + 1
// },0)
// console.log(result);


// D. sort() – 5 Questions
// sort() array ke elements ko ascending ya descending order mein arrange karta hai.
// 1. Students ko marks ke according ascending order mein sort karo.
// 2. Students ko marks ke according descending order mein sort karo.
// 3. Students ko age ke according ascending order mein sort karo.
// 4. Students ko names ke alphabetical order mein sort karo.
// 5. Students ko fees ke according descending order mein sort karo.

// let ascending = [...students].sort((a,b)=> a.marks - b.marks)
// console.log(ascending);


// let descending = [...students].sort((a,b)=> b.marks - a.marks)
// console.log(descending);

// let ascending = [...students].sort((a,b)=> a.age - b.age)
// console.log(ascending);

// let nameSort = [...students].sort((a,b)=> a.name.localeCompare(b.name))
// console.log(nameSort);

// let descending = [...students].sort((a,b)=> b.fees - a.fees)
// console.log(descending);

// E. forEach() – 5 Questions
// forEach() array ke har element par operation perform karta hai. Ye new array return nahi karta.
// 1. Sabhi students ke names print karo.
// 2. Sabhi students ke names aur marks print karo.
// 3. Sabhi students ke names ke saath course print karo.
// 4. Har student ka result print karo: marks 40 ya usse zyada hain toh Pass, otherwise Fail.
// 5. Har student ki fees par 10% discount calculate karke print karo.