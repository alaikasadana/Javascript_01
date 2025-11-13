document.getElementById("btn1").addEventListener("click",mydata);

let table = ` <table border="1">
               <tr>
                <th>Name</th>
                <th>Roll no</th>
                <th>City</th>
                <th>Fees</th>
               </tr>  `


          


async function mydata(){
    let api="http://localhost:3000/students";

    const Obj = await fetch(api);
    const Data = await Obj.json();
    console.log(Data);
   
    Data.map((key)=>{
           table+= `<tr>
           <td> ${key.name}</td>
             <td> ${key.rollno}</td>
             <td> ${key.city}</td>
             <td> ${key.fees}</td>
           </tr> `
    })

    table+="</table>";
    document.getElementById("demo").innerHTML=table;

}