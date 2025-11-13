let person = [
    {
        name:"alaika",
        city:"bhopal",
        contact:890880
    },

        {
        name:"aryan",
        city:"indore",
        contact:890899
    }
    ,

        {
        name:"shakti",
        city:"rewa",
        contact:890789
    }
]

let data = document.querySelector('#showdata')
let result = person.map((x)=>
    ` <tr>
<td> ${x.name}</td>
<td>${x.contact}</td>
<td>${x.city}</td>
</tr>
`).join(" ")

data.innerHTML = result


// console.log(person);

// let result = person.map((a)=>{return a.contact})
// console.log(result);

// let filer = person.filter((a)=>{return a.city=="rewa"})
// console.log(filer);


