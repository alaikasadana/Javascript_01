// PRACTICE QUESTION 1 :
// document.getElementById("bt1").addEventListener("click" , myfun);

// function myfun(){

//     alert("Welcom to Cybrom Bhopal !")
// }

//--------------------------------------------------------------------------------------------------------------------------------------



// PRACTICE QUESTION 2 :
// document.getElementById("bt2").addEventListener("click" , sum);

// function sum(){
//     let no1=Number(document.getElementById("num1").value);
//     let no2=Number(document.getElementById("num2").value);
//     let ans = no1+no2;
//     alert("Addition : " + ans);
// }

// ---------------------------------------------------------------------------------------------------------------------------------------



// // PRACTICE QUESTION 3 :
// document.getElementById("total").addEventListener("click" , marks);

// function marks(){
//     let no1=Number(document.getElementById("phy").value);
//     let no2=Number(document.getElementById("chem").value);
//     let no3=Number(document.getElementById("math").value);
//     let no4=Number(document.getElementById("eng").value);
//     let ans = no1+no2+no3+no4;
//     let per = ans/400 * 100 ;
//     alert("TOTAL MARKS : " + ans + "  " +  "PERCENTAGE : " + per );

// }

// ------------------------------------------------------------------------------------------------------------------------------------------

// PRACTICE QUESTION 4 :
document.getElementById("cal").addEventListener("click" , totalsalary);

function totalsalary(){
    let no1=Number(document.getElementById("bs").value);
    let no2=Number(document.getElementById("te").value);
    let no3=Number(document.getElementById("da").value);
    let no4=Number(document.getElementById("hra").value);

    let result = no1+no2+no3+no4;

    if(result > 50000){alert("YOU HAVE TO PAY TAX : " + result)}
    else{alert("YOU DONT HAVE TO PAY TAX : " + result)}
}