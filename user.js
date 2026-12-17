
async function displaydata() {
    try {
        let res = await fetch("http://localhost:3001/student");

        if (!res.ok) {
            throw new Error("Data not getting");
        }

        let data = await res.json();

        show(data);

    } catch (error) {
        console.log(error.message);
    }
}

function show(data) {

    let container = document.getElementById("container");

    let item = document.createElement("div");

    item.innerHTML = data.map((student) => {
        return `
            <p>Name: ${student.name}</p>
            <img src="${student.image}" width="150">
        `;
    }).join("");

    container.innerHTML = "";
    container.append(item);
}

displaydata();
