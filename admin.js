

async function fetchData() {

    try {
        let res = await fetch("http://localhost:3001/student");

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        let data = await res.json();

        console.log(data);
        console.log(data[0].id);

        showData(data);

    } catch (error) {
        console.log(error.message);
    }
}

function showData(data) {

    let container = document.getElementById("container");

    let item = document.createElement("div");

    item.innerHTML = data.map((Student) => {
        return `
            <p>Id: ${Student.id}</p>
            <p>Name: ${Student.name}</p>
            <button id="deletebtn${Student.id}">Delete</button>
            <button id="editbtn${Student.id}">Edit</button>
        `;
    }).join("");

    container.appendChild(item);

    data.forEach(student => {

        let delbtn = document.getElementById(`deletebtn${student.id}`);
        let editbtn = document.getElementById(`editbtn${student.id}`);

        delbtn.onclick = () => {
           deleteData(student.id)
        };

        editbtn.onclick = () =>{
         editData(student.id)

        }

    });
}

//delete  Data

async function deleteData(id) {

    try {
        let res = await fetch(`http://localhost:3001/student/${id}`, {
            method: "DELETE"
        });

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        alert("Data deleted successfully!");

        fetchData();

    } catch (error) {
        console.log(error.message);
    }
}


async function editData(id) {

    try {

        let res = await fetch(`http://localhost:3001/student/${id}`);

        if (!res.ok) {
            throw new Error("Data not found");
        }

        let data = await res.json();

        let studentId = document.getElementById("id");
        let studentname = document.getElementById("name");
        let image = document.getElementById("image");

        studentId.value = data.id;
        studentname.value = data.name;
        image.value = data.image || "";

    } 
    catch (error) {
        console.log(error.message);
    }
}




async function saveData() {

    let studentId = document.getElementById("id").value;
    let studentname = document.getElementById("name").value;
    let image = document.getElementById("image").value;

    let obj = {
        "name": studentname,
        "image": image
    };

    let stMethod = studentId ? "PUT" : "POST";

    const URL = studentId
        ? `http://localhost:3001/student/${studentId}`: "http://localhost:3001/student";

    try {

        let res = await fetch(URL, {
            method: stMethod,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...(studentId && { id: studentId }),
                ...obj
            })
        });

        if (!res.ok) {
            throw new Error("Data not saved");
        }

        alert(studentId ? "Data updated successfully!" : "Data added successfully!");

        fetchData();

    } catch (error) {
        console.log(error.message);
    }
}

document.addEventListener("DOMContentLoaded", fetchData);
