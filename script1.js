// Navbar toggle
function toggleMenu() {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("active");
}
// Patient form submit
document.getElementById("patientForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const patientData = {
    name: document.getElementById("name").value,
    address: document.getElementById("address").value,
    phone: document.getElementById("phone").value,
    department: document.getElementById("department").value,
  };

  const response = document.getElementById("formResponse");

  try {
    // POST request to backend
    const res = await fetch("http://localhost:3000/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patientData),
    });

    const data = await res.json();
    console.log(data);

    // Success / error message
    if (data.success || data.patient) {
      response.textContent = "Appointment booked successfully! ✅";
      this.reset(); // clear form
    } else {
      response.textContent = "Error: " + (data.message || "Something went wrong");
    }

  } catch (err) {
    console.error(err);
    response.textContent = "Server Error ❌";
  }
});
