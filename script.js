const API_URL = "PASTE_YOUR_WEB_APP_URL_HERE";

const clientForm = document.getElementById("clientForm");
const clientTableBody = document.getElementById("clientTableBody");


// SAVE CLIENT
clientForm.addEventListener("submit", async function(e) {

  e.preventDefault();

  const clientData = {
    name: document.getElementById("clientName").value,
    phone: document.getElementById("clientPhone").value,
    email: document.getElementById("clientEmail").value,
    therapist: document.getElementById("therapistName").value,
    therapistDetails: document.getElementById("therapistDetails").value,
    upcomingSession: document.getElementById("upcomingSession").value,
    plannedSessions: document.getElementById("plannedSessions").value,
    feedback: document.getElementById("clientFeedback").value,
    report: document.getElementById("sessionReport").value
  };

  try {

    const response = await axios.post(API_URL, clientData);

    if(response.data.status === "success") {

      alert("Client Saved Successfully");

      clientForm.reset();

      fetchClients();

    } else {

      alert("Error Saving Client");
    }

  } catch(error) {

    console.error(error);

    alert("Something went wrong");
  }
});


// FETCH CLIENTS
async function fetchClients() {

  try {

    const response = await axios.get(API_URL);

    const clients = response.data;

    clientTableBody.innerHTML = "";

    clients.reverse().forEach(client => {

      const row = `
        <tr>
          <td>${client.Name || "-"}</td>
          <td>${client.Phone || "-"}</td>
          <td>${client.Therapist || "-"}</td>
          <td>${client.UpcomingSession || "-"}</td>
          <td>${client.Feedback || "-"}</td>
        </tr>
      `;

      clientTableBody.innerHTML += row;
    });

  } catch(error) {

    console.error(error);
  }
}


// LOAD CLIENTS
fetchClients();