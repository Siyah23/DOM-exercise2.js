// Select HTML elements
const profileCard = document.getElementById('profileCard');
const profileImage = document.getElementById('profileImage');
const profileName = document.getElementById('profileName');
const profileRole = document.getElementById('profileRole');

const UpdateNameBtn = document.getElementById('updateNameBtn');
const UpdateRoleBtn = document.getElementById('updateRoleBtn');
const toggleStatusBtn = document.getElementById('toggleStatusBtn');
const changeImageBtn = document.getElementById('changeImageBtn');

// Update Name and Role:
UpdateNameBtn.addEventListener('click', function() {
  const newName = prompt("Enter a new name:");
  if (newName) {
    profileName.textContent = newName;
  }
});

UpdateRoleBtn.addEventListener('click', function () {
  const newRole = prompt("Enter a new role:");
  if (newRole) {
    profileRole.textContent = newRole;
  }
});

// Toggle Active Status
toggleStatusBtn.addEventListener("click", function () {
  profileCard.classList.toggle("active-status");
});

// Change Profile Image
changeImageBtn.addEventListener("click", function () {
  const newImageUrl = prompt("Enter a new image URL:");
  if (newImageUrl) {
    profileImage.src = newImageUrl;
  }
});
