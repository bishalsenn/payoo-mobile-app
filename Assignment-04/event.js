// adding-list-item//

const headingtag = document.querySelector("h1");
headingtag.style.color = "orange";

const myul = document.getElementById("my-ul");
const myNewlist = document.createElement("li");
myNewlist.innerText = "i am three";
myul.appendChild(myNewlist);

//  <!-- update-text -->
document
  .getElementById("btn-update-title")
  .addEventListener("click", function () {
    // console.log("button clicked");
    const pageTitleElement = document.getElementById("title-text");
    console.log(pageTitleElement);
    pageTitleElement.innerText = "bishal";
  });

// <!-- login-info -->
document.getElementById("btn-login").addEventListener("click", function () {
  // console.log("btn-clicked");
  const userInfoEl = document.getElementById("user-info");
  userInfoEl.innerText = "Login Sucessfull";
});

// <!-- input-area -->

// set eventlistner
document.getElementById("btn-update").addEventListener("click", function () {
  console.log("input btn clicked");

  //   get the text from the input field
  const nameInput = document.getElementById("input-name");
  console.log(nameInput);
  const name = nameInput.value;
  console.log("name", name);

  //   set the name
  const nameP = document.getElementById("name");
  nameP.innerText = name;
});

// <!-- Adding-comment-box -->

document
  // step-1 :set an eventy handler to the button
  .getElementById("btn-post-comment")
  .addEventListener("click", function () {
    // step-2: get the text written in the comment text area
    const commentTextBox = document.getElementById("comment-text-box");

    const newComment = commentTextBox.value;
    // step-3: get the parent node where to publish  comment
    const commentContainer = document.getElementById("comment-container");

    // step-4 : create a comment paragraph and set the inner text
    const commentElement = document.createElement("p");
    commentElement.classList.add("comment");
    commentElement.innerText = newComment;

    // step-5: append the new p tag to the parent node
    commentContainer.appendChild(commentElement);

    // step-6: clear the trext area
    commentTextBox.value = " ";
  });

//  <!-- add list -item and remove item -->

// const items = document.getElementsByClassName("item");
// for (const item of items) {
//   item.addEventListener("click", function (event) {
//     event.target.parentNode.removeChild(event.target); //---> ++remove item
//   });
// }
document.getElementById("item-list").addEventListener("click", function () {
  event.target.parentNode.removeChild(event.target);
});

//add new item//
document.getElementById("btn-add-item").addEventListener("click", function () {
  const ol = document.getElementById("item-list");
  //new-item//

  const li = document.createElement("li");
  li.classList.add("item");
  li.innerText = "New item added";
  //add with the parent//
  ol.appendChild(li);
});
