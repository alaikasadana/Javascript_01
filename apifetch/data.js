// ------------------------------
// 🔹 Fetch All Data
// ------------------------------
async function apifetch() {
    try {
        const response = await fetch('http://localhost:3000/Student');
        const resDATA = await response.json();

        const trdata = resDATA.map(e => `
            <tr>
                <td>${e.id}</td>
                <td>${e.name}</td>
                <td>${e.contact}</td>
                <td>${e.city}</td>
                <td>${e.age}</td>
                <td>${e.email}</td>
                <td><button onclick="mydelete('${e.id}')">Delete</button></td>
                <td><button onclick="myedit('${e.id}')">Edit</button></td>
            </tr>
        `).join("");

        document.querySelector('#apidata').innerHTML = trdata;
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

apifetch();


// ------------------------------
// 🔹 Add New Student
// ------------------------------
async function frmdata() {
    const frmdata = {
        name: document.querySelector('#name').value,
        contact: document.querySelector('#contact').value,
        city: document.querySelector('#city').value,
        age: document.querySelector('#age').value,
        email: document.querySelector('#email').value
    };

    try {
        await fetch('http://localhost:3000/Student', {
            method: "POST",
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(frmdata)
        });

        alert("Data inserted successfully!");
        clearForm();
        apifetch();
    } catch (error) {
        console.error("Error inserting data:", error);
    }
}

// clear form after submit
function clearForm() {
    document.querySelector('#name').value = '';
    document.querySelector('#contact').value = '';
    document.querySelector('#city').value = '';
    document.querySelector('#age').value = '';
    document.querySelector('#email').value = '';
}


// ------------------------------
// 🔹 Delete Student
// ------------------------------
async function mydelete(id) {
    try {
        await fetch(`http://localhost:3000/Student/${id}`, { method: "DELETE" });
        alert("Data deleted successfully!");
        apifetch();
    } catch (error) {
        console.error("Error deleting data:", error);
    }
}


// ------------------------------
// 🔹 Edit Student (Load form)
// ------------------------------
async function myedit(id) {
    try {
        const data = await fetch(`http://localhost:3000/Student/${id}`);
        const res = await data.json();

        const frmdata = `
            <h3>Edit Student</h3>
            <input type="text" value="${res.id}" readonly id="id1"><br><br>
            <input type="text" value="${res.name}" id="name1"><br><br>
            <input type="text" value="${res.contact}" id="contact1"><br><br>
            <input type="text" value="${res.city}" id="city1"><br><br>
            <input type="number" value="${res.age}" id="age1"><br><br>
            <input type="email" value="${res.email}" id="email1"><br><br>
            <button onclick="updateData('${res.id}')">Update</button>
        `;

        document.querySelector('#showfrm').innerHTML = frmdata;
    } catch (error) {
        console.error("Error fetching for edit:", error);
    }
}


// ------------------------------
// 🔹 Update Student
// ------------------------------
async function updateData(id) {
    const updated = {
        name: document.querySelector('#name1').value,
        contact: document.querySelector('#contact1').value,
        city: document.querySelector('#city1').value,
        age: document.querySelector('#age1').value,
        email: document.querySelector('#email1').value
    };

    try {
        await fetch(`http://localhost:3000/Student/${id}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updated)
        });

        alert("Data updated successfully!");
        document.querySelector('#showfrm').innerHTML = "";
        apifetch();
    } catch (error) {
        console.error("Error updating data:", error);
    }
}
