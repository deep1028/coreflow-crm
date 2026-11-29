const clientsTableBody = document.getElementById("clients-table-body");
const clientsEmptyState = document.getElementById("clients-empty-state");
const clientsNoResults = document.getElementById("clients-no-results");
const totalClients = document.getElementById("total-clients");
const activeClients = document.getElementById("active-clients");
const inactiveClients = document.getElementById("inactive-clients");

let clients = JSON.parse(localStorage.getItem("dataOnBrowser")) || [];
clients.forEach(function(client){
    if(!client.status){
        client.status = "active";
    }
});

localStorage.setItem("dataOnBrowser", JSON.stringify(clients));

function renderClients(clientList){
    clientsTableBody.innerHTML = "";

    if (clients.length === 0){
        clientsEmptyState.style.display = "flex";
        clientsNoResults.style.display = "none";
        return;
    }
    else if(clientList.length === 0){
        clientsEmptyState.style.display = "none";
        clientsNoResults.style.display = "flex";
        return;
    }
    else{
        clientsEmptyState.style.display = "none";
        clientsNoResults.style.display = "none";
    }

    clientList.forEach(function(client){
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const companyCell = document.createElement("td");
        const emailCell = document.createElement("td");
        const phoneCell = document.createElement("td");
        const statusCell = document.createElement("td");

        const actionsCell = document.createElement("td");
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.classList.add("edit-client-btn");
        editBtn.textContent = "Edit";
        editBtn.dataset.id = client.id;
        const dltBtn = document.createElement("button");
        dltBtn.type = "button";
        dltBtn.classList.add("delete-client-btn");
        dltBtn.textContent = "Delete";
        dltBtn.dataset.id = client.id;
        actionsCell.appendChild(editBtn);
        actionsCell.appendChild(dltBtn);

        nameCell.textContent = client.name;
        companyCell.textContent = client.companyName;
        emailCell.textContent = client.email;
        phoneCell.textContent = client.phone;
        statusCell.textContent = client.status;

        row.appendChild(nameCell);
        row.appendChild(companyCell);
        row.appendChild(emailCell);
        row.appendChild(phoneCell);
        row.appendChild(statusCell);
        row.appendChild(actionsCell);
        clientsTableBody.appendChild(row);
    });
}
renderClients(clients);