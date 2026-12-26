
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

 let h1 = document.querySelector('h1');
  
 function changeColor(color, delay, callback){
    setTimeout(()=>{
        h1.style.color = color;
        if(callback){
            callback();
        }
    },delay);
 }
 changeColor('red', 1000, ()=>{changeColor('green', 1000, ()=>{changeColor('blue', 1000, ()=>{changeColor('yellow', 1000)})})});