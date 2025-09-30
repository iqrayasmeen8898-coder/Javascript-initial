let student = {
    name: "Ali" ,
    age: 25,
    cgpa: 3.5,
    ispass: true,

};
for (let key in student){
    console.log( "key=" , key , "value =" , student[key]);
}