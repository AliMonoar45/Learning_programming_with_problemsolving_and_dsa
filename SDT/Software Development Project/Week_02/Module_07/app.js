// const target = document.getElementsByClassName("title");
/* const target = document.getElementById("title");
console.log(target);
target.style.color = "red";

const allBox = document.getElementsByClassName("box");

for (let i = 0; i < allBox.length; i++) {
  const element = allBox[i];
  console.log(element);
  element.style.backgroundColor = "green";

  if (element.innerText == "box 5") {
    element.style.backgroundColor = "red";
  }
}
 */

// Add click event listener to the button
document.getElementById("handleAdd").addEventListener("click", (e) => {
  console.log("hello box");

  // Get the text entered in the input field
  const inputValue = document.getElementById("searchBox").value;
  console.log(inputValue);

  // Get the comment container element
  const commentPlace = document.getElementsByClassName("comment-container")[0];
  console.log(commentPlace);

  // Create a new paragraph element for the comment
  const p = document.createElement("p");

  // Add a class to identify comment elements
  p.classList.add("child");

  // Set the comment text
  p.innerText = inputValue;

  // Append the comment to the container
  commentPlace.appendChild(p);

  // Clear the input field after adding the comment
  document.getElementById("searchBox").value = "";

  // Get all comment elements
  const allComments = document.getElementsByClassName("child");

  // Add click event to each comment
  for (const element of allComments) {
    element.addEventListener("click", (e) => {
      // Remove the clicked comment from the container
      e.target.parentNode.removeChild(element);
    });
  }
});

// const handleSearch = (e) => {
//   console.log("hello box");
// };

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    displayData(data);
  })
  .catch((err) => {
    console.error(err);
  });

const displayData = (userData) => {
  const container = document.getElementById("userData-container");

  userData.forEach((user) => {
    console.log(user);
    const div = document.createElement("div");

    div.innerHTML = `
    <div class="card shadow-lg border-0 rounded-4 mt-4">
    <div class="card-header bg-dark text-white py-3">
        <h3 class="mb-0">${user.name}</h3>
    </div>

    <div class="card-body p-4">
        <div class="mb-3">
            <strong>ID:</strong> ${user.id}
        </div>

        <div class="mb-3">
            <strong>Username:</strong> ${user.username}
        </div>

        <div class="mb-3">
            <strong>Email:</strong> ${user.email}
        </div>

        <hr>

        <h5 class="text-secondary mb-3">Address</h5>

        <p class="mb-0 text-muted">
            ${user.address.street}, ${user.address.suite}<br>
            ${user.address.city}, ${user.address.zipcode}
        </p>
    </div>
</div>

    `;
    container.appendChild(div);
  });
};
