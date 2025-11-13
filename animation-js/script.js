// Animation 1
// let wd=1;
// let objInt;
// function myFun(){
//     wd=wd+10;
//     let obj = document.getElementById("box");
//     obj.style.width=wd+"px";

// }

// function myStart(){
//   objInt =  setInterval(myFun, 100);

// }

// function mystop(){
//   clearInterval(objInt);
// }






// Animation 2
let left=10;
let objInt ;
function ballmove(){
    left=left+5;
let obj = document.getElementById("ball");
obj.style.left=left+"px";

if(left>=1200){
    clearInterval(objInt);
}
}

function myStart(){
  objInt = setInterval(ballmove , 10);
}

