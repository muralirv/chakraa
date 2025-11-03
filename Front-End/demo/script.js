const rows = document.getElementById('rows');
const popup = document.getElementById('popUp');
const closebtn = document.getElementById('close-btn');
const addButton = document.getElementById('addButton');
const saveBtn = document.getElementById('saveBtn');
const popupTitle = document.getElementById('popupTitle');

// Delete popup elements
const deletePopup = document.getElementById('deletePopup');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');

let isEditing = false;
let editUserId = null;
let editRow = null;
let deleteUserId = null;
let deleteRow = null;

// 🔹 Fetch all users
fetch('https://dummyjson.com/users')
  .then(res => res.json())
  .then(data => data.users.forEach(user => addUserData(user)));

// 🔹 Add table row
function addUserData(user) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${user.id}</td>
    <td>${user.firstName}</td>
    <td>${user.email}</td>
    <td>${user.age}</td>
    <td>
      <button class="editBtn">Edit</button>
      <button class="deleteBtn">Delete</button>
    </td>
  `;

  // 🟢 Edit user
  row.querySelector('.editBtn').addEventListener('click', () => {
    popup.style.display = 'flex';
    popupTitle.innerText = 'Edit User';
    saveBtn.innerText = 'Update';
    isEditing = true;

    editUserId = user.id;
    editRow = row;

    // Fill data
    document.getElementById('firstName').value = user.firstName;
    document.getElementById('email').value = user.email;
    document.getElementById('age').value = user.age;
  });

  // 🔴 Delete user
  row.querySelector('.deleteBtn').addEventListener('click', () => {
    deleteUserId = user.id;
    deleteRow = row;
    deletePopup.style.display = 'flex'; // show confirm popup
  });

  rows.appendChild(row);
}

// 🟢 Add user popup open
addButton.addEventListener('click', () => {
  popup.style.display = 'flex';
  popupTitle.innerText = 'Add User';
  saveBtn.innerText = 'Save';
  isEditing = false;
  clearForm();
});

// Close add/edit popup
closebtn.addEventListener('click', () => {
  popup.style.display = 'none';
  clearForm();
});

// 🔹 Clear form
function clearForm() {
  document.getElementById('firstName').value = '';
  document.getElementById('email').value = '';
  document.getElementById('age').value = '';
  ['firstName', 'email', 'age'].forEach(id => {
    document.getElementById(id).style.borderColor = '#ccc';
  });
  document.querySelectorAll('.error').forEach(e => (e.style.display = 'none'));
}

// 🔹 Save or Update user
saveBtn.addEventListener('click', async () => {
  const nameInput = document.getElementById('firstName');
  const emailInput = document.getElementById('email');
  const ageInput = document.getElementById('age');

  const errName = document.getElementById('errFirst');
  const errEmail = document.getElementById('errEmail');
  const errAge = document.getElementById('errAge');

  let valid = true;

  if (nameInput.value.trim() === '') {
    errName.style.display = 'block';
    nameInput.style.borderColor = 'red';
    valid = false;
  } else {
    errName.style.display = 'none';
    nameInput.style.borderColor = 'green';
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailInput.value.trim().match(emailPattern)) {
    errEmail.style.display = 'block';
    emailInput.style.borderColor = 'red';
    valid = false;
  } else {
    errEmail.style.display = 'none';
    emailInput.style.borderColor = 'green';
  }

  if (ageInput.value.trim() === '' || ageInput.value <= 0) {
    errAge.style.display = 'block';
    ageInput.style.borderColor = 'red';
    valid = false;
  } else {
    errAge.style.display = 'none';
    ageInput.style.borderColor = 'green';
  }

  if (!valid) return;

  const userData = {
    firstName: nameInput.value.trim(),
    email: emailInput.value.trim(),
    age: ageInput.value.trim(),
  };

  if (isEditing) {
    await fetch(`https://dummyjson.com/users/${editUserId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })
      .then(res => res.json())
      .then(updated => {
        editRow.cells[1].innerText = updated.firstName;
        editRow.cells[2].innerText = updated.email;
        editRow.cells[3].innerText = updated.age;
        alert(`User with ID ${editUserId} updated successfully!`);
      });
  } else {
    await fetch('https://dummyjson.com/users/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })
      .then(res => res.json())
      .then(newUser => {
        addUserData(newUser);
        alert('User added successfully!');
      });
  }

  popup.style.display = 'none';
  clearForm();
});

// 🧠 Real-time validation
['firstName', 'email', 'age'].forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('input', () => {
    input.style.borderColor = '#ccc';
    document.getElementById(
      'err' + input.id.charAt(0).toUpperCase() + input.id.slice(1)
    ).style.display = 'none';
  });
});

// 🔴 Delete popup buttons
cancelDeleteBtn.addEventListener('click', () => {
  deletePopup.style.display = 'none';
});

confirmDeleteBtn.addEventListener('click', async () => {
  await fetch(`https://dummyjson.com/users/${deleteUserId}`, {
    method: 'DELETE',
  })
    .then(res => res.json())
    .then(() => {
      deleteRow.remove();
      alert(`User with ID ${deleteUserId} deleted successfully!`);
    })
    .catch(err => console.error('Delete error:', err));

  deletePopup.style.display = 'none';
});
