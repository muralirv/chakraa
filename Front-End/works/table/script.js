const tableBody = document.getElementById("tableBody");

fetch('https://dummyjson.com/users')
  .then(res => res.json())
  .then(data => {
    data.users.forEach(user => {
      const address = user.address
        ? `${user.address.address}, ${user.address.city}`
        : 'N/A';

      const row = `
        <tr>
          <td>${user.id}</td>
          <td>${user.firstName}</td>
          <td>${user.lastName}</td>
          <td>${user.age}</td>
          <td>${address}</td>
        </tr>
      `;

      tableBody.innerHTML += row;
    });
  })
  .catch(err => console.error("Error fetching users:", err));
