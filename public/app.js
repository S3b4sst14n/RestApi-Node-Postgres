const API = "/users";

const form = document.getElementById("user-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const userIdInput = document.getElementById("user-id");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const usersBody = document.getElementById("users-body");

async function fetchUsers() {
  const res = await fetch(API);
  const users = await res.json();
  renderUsers(users);
}

function renderUsers(users) {
  if (!users.length) {
    usersBody.innerHTML = '<tr><td colspan="5" class="empty">No users yet.</td></tr>';
    return;
  }
  usersBody.innerHTML = users.map((u) => `
    <tr>
      <td>${u.id}</td>
      <td>${escape(u.name)}</td>
      <td>${escape(u.email)}</td>
      <td>${new Date(u.created_at).toLocaleDateString()}</td>
      <td>
        <div class="row-actions">
          <button class="btn-edit" onclick="startEdit(${u.id}, '${escape(u.name)}', '${escape(u.email)}')">Edit</button>
          <button class="btn-delete" onclick="deleteUser(${u.id})">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function escape(str) {
  return String(str).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = userIdInput.value;
  const body = { name: nameInput.value, email: emailInput.value };

  if (id) {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }

  resetForm();
  fetchUsers();
});

window.startEdit = function (id, name, email) {
  userIdInput.value = id;
  nameInput.value = name;
  emailInput.value = email;
  formTitle.textContent = "Edit user";
  submitBtn.textContent = "Update";
  cancelBtn.classList.remove("hidden");
  nameInput.focus();
};

cancelBtn.addEventListener("click", resetForm);

window.deleteUser = async function (id) {
  if (!confirm("Delete this user?")) return;
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchUsers();
};

function resetForm() {
  form.reset();
  userIdInput.value = "";
  formTitle.textContent = "New user";
  submitBtn.textContent = "Create";
  cancelBtn.classList.add("hidden");
}

fetchUsers();
