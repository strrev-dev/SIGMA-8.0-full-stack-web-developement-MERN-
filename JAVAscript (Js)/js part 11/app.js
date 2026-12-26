
// function one(){
//     return 1;

// }
//  function two(){
//     return one() + one();
//  }

//  function three(){
//     let ans = two() + one();
//      console.log(ans);
//  }
//   three();

// callback hell

//  let h1 = document.querySelector('h1');
  
//  function changeColor(color, delay, callback){
//     setTimeout(()=>{
//         h1.style.color = color;
//         if(callback){
//             callback();
//         }
//     },delay);
//  }
//  changeColor('red', 1000, ()=>{changeColor('green', 1000, ()=>{changeColor('blue', 1000, ()=>{changeColor('yellow', 1000)})})});

// function savetoDb(data, success, failure) {
//   const internetSpeed = Math.floor(Math.random() * 10) + 1;

//   if (internetSpeed > 4) {
//     success();
//   } else {
//     failure();
//   }
// }

// savetoDb(
//   "apna college",
//   () => {
//     console.log("success1: data1 saved");
//     savetoDb(
//       "hello world",
//       () => {
//         console.log("success2: data2 saved");
//         savetoDb(
//           "deepan",
//           () => {
//             console.log("success3: data3 saved");
//           },
//           () => {
//             console.log("failure3: weak connection");
//           }
//         );
//       },
//       () => {
//         console.log("failure2: weak connection");
//       }
//     );
//   },
//   () => {
//     console.log("failure1: weak connection");
//   }
// );

function savetoDb(data){
    return new Promise((resolve, reject) => 
    {
     const internetSpeed = Math.floor(Math.random()*10 +1);
      if(internetSpeed > 4){
        resolve(`success : ${data} was saved `);
      }
      else {
        reject(`failure : ${data} was not saved due to weak connection`);
      }
    });
}

// let request = savetoDb("My name");
//  request.then(()=>{ console.log("Promise resolved");
//     console.log(request);

//  })
//  .catch(()=>{ console.log("Promise rejected");
//     console.log(request);
//  });


 // Promise chaining

   savetoDb("My name")
   .then(() => {
    console.log(" data 1 saved, Promise resolved");
    return savetoDb("My name 2");
   })
   .then(() => {
    console.log(" data 2 saved, Promise resolved");
   })
    .catch(() => {
    console.log("Promise rejected");
   });