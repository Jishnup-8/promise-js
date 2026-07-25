//PROMISE
//1) STATES OF PROMISES
//PENDING-> the work still is running
//RESOLVE-> .then...the work finished succeffully
//REJECT->.catch....the work failed
//new is  a  constructor
// let myPromise =new Promise((resolve, reject)=>{
//     // let success= true;
//     // if(success){
//     //     resolve('Promise resolved')
//     // }else{
//     //     reject("Promise Reject")
//     // }
//     let success= false;
//     if(success){
//         resolve('Promise resolved')
//     }else{
//         reject("Promise Reject")
//     }

    
    

// })
// myPromise.
// then((result)=>console.log(result))
// .catch((error)=> console.log(error))
// function addNumbers(a,b){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(typeof a === 'number' && typeof b ==='number'){
//                 resolve(a+b)
//             }else{
//                 reject('Both value must be number')
//             }
           
//         },2000)
//     })
// }
// addNumbers('10',20)
// .then((result)=>console.log("Result : ", result))
// .catch((error)=> console.log("Error : ",error))
// let checkEven = new Promise((resolve,reject)=>{
//     let number =4;
//     if(number %2 ===0)resolve("the number is even!");
//     else reject("the number is odd!");
// });
// checkEven
// .then((message)=>console.log(message)).catch((error)=>console.log(error))
//PROMSE.ALL
// const p1 =Promise.resolve(10);
// const p2 =Promise.reject(20);
// const p3=Promise.resolve(30);
// Promise.all([p1,p2,p3])
// .then(results =>{
//     console.log("All results:",results);
// })
// .catch(error=>{
//     console.log("Error:",error);
// });
//PROMSE. RACE()
// let fast = new Promise(resolve=>setTimeout(()=>resolve("Fast"),
// 1000));
// let slow = new Promise(resolve=>setTimeout(()=>resolve("slow"),
// 2000));
// Promise.race([fast,slow])
// .then(result=> console.log(result));
//Promise.any()
// const p1 =Promise.reject(10);
// const p2 =Promise.reject(20);
// const p3=Promise.reject(30);
// Promise.any([p1,p2,p3])
// .then(result=>console.log(result))
// .catch(error=>console.log(error))

