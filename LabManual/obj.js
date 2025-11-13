let people = [];
let n = prompt("How many people?");

for (let i = 0; i < n; i++) {
  let name = prompt("Enter name:");
  let age = prompt("Enter age:");
  people.push({ name, age });
}

var list = "";
for (var i = 0; i < people.length; i++) {
  list += "<li>" + people[i].name + " (Age: " + people[i].age + ")</li>";
}


document.getElementById("result").innerHTML = "<ul>" + list + "</ul>";