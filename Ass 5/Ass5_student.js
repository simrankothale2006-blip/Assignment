const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmailcom",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmailcom",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

//1.
console.log("1.All student records:");
console.log(students);

//2.
console.log("2.Student name, Email and Courses:");
const studentDetails= students.map(function(student){
    return{
        name:student.name,
        email:student.email,
        course:student.course
    };
});
console.log(studentDetails);

//3.
console.log("3.MERN Stack Students:");
const mernStudents = students.filter(function(student){
    return student.course === "MERN Stack";
});
console.log(mernStudents);

//4.
console.log("4.Students scoring more than 75 marks:");
const highScores = students.filter(function(student){
    return student.marks > 75;
});
console.log(highScores);

//5.
console.log("5.Students with ID 3:");
const student = students.find(function(student){
    return student.id === 3;
});
console.log(student);

//6.
console.log("6.Studnets sorted by marks:");
const sortedStudents = [...students].sort(function(a,b){
    return b.marks - a.marks;
});
console.log(sortedStudents);

//7.
console.log("7.Student names in uppercase:");
const upperCaseNames = students.map(function(student){
    return student.name.toUpperCase();
});
console.log(upperCaseNames);