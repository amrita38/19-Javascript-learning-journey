let student={
    name:"Amrita",
    course:"fsd",
    status:"pass",
    fees:"3000000"
}
// for in liio is used for iteration over objects
for(let key in student){
    console.log(key+":"+student[key])

}
console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))
