// adding-list-item//

const headingtag = document.querySelector("h1");
headingtag.style.color = "orange";

const myul = document.getElementById("my-ul");
const myNewlist = document.createElement("li");
myNewlist.innerText = "i am three";
myul.appendChild(myNewlist);

// adding-comment-section -js//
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
