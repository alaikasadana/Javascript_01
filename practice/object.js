// //destructure of an array
// let [name , height , place] = ["alaika" , 5.7 , "bhopal"]
// console.log(name)
// console.log(height)
// console.log(place)

// //destructure of an object
// let {namee , year , course} = 
// {namee:"alaika" ,
//     year : 2 ,
//     course : "bca" }

//     console.log(namee)
// console.log(year)
// console.log(course)


//to update and add
// let person = {
//   name : "alaika",
//   age: 2,
//   place : "bhopal"
// }
// console.log(person)
// person.place = "indore"
// person.email = "anss@s"



// let person = {
//   name : "alaika",
//   age: 2,
//   place : "bhopal",

//   account : {
//     balance:9000
//   }
// ,
//   sum:function(){
//     console.log("heyy")
//   }

//   ,

//   ar:[3000,7000]
// }

// console.log(person.account)
// console.log(person.ar[0])
// person.sum()



let person = {
  name : "alaika",
  age: 2,
  place : "bhopal"
}

for(let k in person){
    console.log(k + ":" + person[k]);
    
}

let key = Object.keys(person)
console.log(key[1]);   // to target key

let val = Object.values(person)
console.log(val[1]);  //to target value
