const popup = document.getElementById("popup");
const addUserBtn = document.getElementById("addUserBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.querySelector("#userTable tbody");

let editRow = null;
let userIdCounter = 1; // Auto-generated IDs

// === OPEN POPUP ===
function openPopup(row = null) {
  popup.style.display = "flex";

  if (row) {
    editRow = row;
    document.getElementById("popupTitle").textContent = "Edit User";
    const cells = row.querySelectorAll("td");
    document.getElementById("firstName").value = cells[1].textContent;
    document.getElementById("lastName").value = cells[2].textContent;
    document.getElementById("email").value = cells[3].textContent;
    document.getElementById("age").value = cells[4].textContent;
  } else {
    editRow = null;
    document.getElementById("popupTitle").textContent = "Add User";
    document.querySelectorAll("#popup input").forEach(i => i.value = "");
  }

  document.querySelectorAll(".error").forEach(e => e.style.display = "none");
}

// === CLOSE POPUP ===
function closePopup() {
  popup.style.display = "none";
}

// === VALIDATION ===
function validateInputs() {
  let valid = true;
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const age = document.getElementById("age");

  document.querySelectorAll(".error").forEach(e => e.style.display = "none");

  if (firstName.value.trim() === "") {
    document.getElementById("errFirst").style.display = "block";
    valid = false;
  }
  if (lastName.value.trim() === "") {
    document.getElementById("errLast").style.display = "block";
    valid = false;
  }
  if (email.value.trim() === "" || !email.value.includes("@")) {
    document.getElementById("errEmail").style.display = "block";
    valid = false;
  }
  if (age.value.trim() === "") {
    document.getElementById("errAge").style.display = "block";
    valid = false;
  }

  return valid;
}

// === SAVE BUTTON ===
saveBtn.addEventListener("click", () => {
  if (!validateInputs()) return;

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

  if (editRow) {
    // 🟡 EDIT EXISTING USER
    const id = editRow.querySelector("td").textContent;
    const cells = editRow.querySelectorAll("td");
    cells[1].textContent = firstName;
    cells[2].textContent = lastName;
    cells[3].textContent = email;
    cells[4].textContent = age;

    fetch(`https://dummyjson.com/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, email, age })
    })
    .then(res => res.json())
    .then(data => console.log("🟢 User updated:", data))
    .catch(err => console.error("❌ Error updating user:", err));

  } else {
    // 🟢 ADD NEW USER
    const newUser = { firstName, lastName, email, age: Number(age) };

    // Add locally
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${userIdCounter}</td>
      <td>${firstName}</td>
      <td>${lastName}</td>
      <td>${email}</td>
      <td>${age}</td>
      <td>
        <button onclick="openPopup(this.parentElement.parentElement)">Edit</button>
        <button onclick="deleteRow(this)">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);

    // API POST
    fetch('https://dummyjson.com/users/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data => console.log("✅ User added:", data))
    .catch(err => console.error("❌ Error adding user:", err));

    userIdCounter++;
  }

  closePopup();
});

// === DELETE ROW ===
function deleteRow(btn) {
  const row = btn.parentElement.parentElement;
  const id = row.querySelector("td").textContent;
  row.remove();

  fetch(`https://dummyjson.com/users/${id}`, {
    method: 'DELETE'
  })
  .then(res => res.json())
  .then(data => console.log("🗑️ User deleted:", data))
  .catch(err => console.error("❌ Error deleting user:", err));
}

// === EVENT LISTENERS ===
addUserBtn.addEventListener("click", () => openPopup());
cancelBtn.addEventListener("click", closePopup);
