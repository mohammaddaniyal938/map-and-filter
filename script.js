let students = [
    { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
    { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
    { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
    { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
    { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];

let studentNames = students.map(student => student.name);
console.log(studentNames);

//--------------------------------------------------------------
let marks = students.map(student => student.marks)
console.log(marks);

//---------------------------------------------------------------
let results = students.map(student => ({
    id : student.id,
    name : student.name,
    marks : student.marks,
    results : student.results >= 50 ? "pass" : "fail"
}))
console.log(results);
//------------------------------------------------------------------
let upperNames = students.map(s => s.name.toUpperCase());
console.log(upperNames);
//----------------------------------------------------------------------
let presentStudents = students.filter(s => s.isPresent === true);
console.log(presentStudents);

//----------------------------------------------------------------------
let passedStudents = students.filter(s => s.marks >= 50);
console.log(passedStudents);

//---------------------------------------------------------------------------
let failedstudent = students.filter(student => student.marks < 50);
console.log(failedstudent);

//------------------------------------------------------------------------
let oldstudent = students.filter(student => student.age < 18);
console.log(oldstudent);

//----------------------------------------------------------------------------
let passedNames = students
  .filter(student => student.marks >= 50)
  .map(student => student.name);

console.log(passedNames);

//-----------------------------------------------------------------------------
let absentupper = students
  .filter(student => student.ispressent === false)
  .map(student => student.name.toUpperCase);

console.log(absentupper);

//-------------------------------------------------------------------------------------
let presentIDs = students
  .filter(student => student.ispressent === true)
  .map(student => student.id);

console.log(presentIDs);
