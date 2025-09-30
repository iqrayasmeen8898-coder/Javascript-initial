// function hello(){
//     console.log("hello");
// }
//  setTimeout(hello,2000);

// console.log("One");
// console.log("Two");
// setTimeout(()=>{
//     console.log("hello");

// }, 4000);
// console.log("Three");
// console.log("Four");

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b ,sumCallback){
//  sumCallback(a,b);
// }
// calculator(1,2,sum);

    // function sum(a,b){
    //     console.log(a+b);
    // }
    // function calculator(a,b ,sumCallback){
    //  sumCallback(a,b);
    // }
    // calculator(1,2,(a,b)=>{
    //     console.log(a+b);
    // }
    // );

    // let age =19;
    // if(age>=18){
    //     if(age>=60) {
    //   console.log("Senior");
    // }else{
    //     console.log("middle");
    // }
    // } else{
    //     console.log("Child");
    // }
    
    // for (let i=0;i<5;i++){
    //     let str="";
    //     for (let j=0;j<5;j++){
    //         str=str+j;
    //     }
    //     console.log(i,str);
    // }

    // function getData(dataId){
    //     setTimeout (()=>{
    //     console.log("data",dataId);
    //     },2000);
    // }
    // getData(1);
    // getData(2);
    // getData(3);  
//     const getPromise = ()=>{
//         return new Promise((resole,reject)=>{
//         console.log("I am promise");
//         reject("error");
//     });
// }
// let promise = getPromise
let promise = new promise((resolve,reject)=>{
    console.log("i am a promise");
    // resolve(123);
}
);