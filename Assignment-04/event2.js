■ Step 2: DOM ■■■■ Element ■■■■■
querySelector, getElementById, createElement ■■■■■■■ ■■■ ■■■
const headingtag = document.querySelector("h1");
headingtag.style.color = "orange";
const myul = document.getElementById("my-ul");
const myNewlist = document.createElement("li");
myNewlist.innerText = "i am three";
myul.appendChild(myNewlist);
■ Step 3: Button ■■■■ Text Update
■■■■■■ ■■■■■ ■■■■ h1 ■■ ■■■■■■ ■■■■■■■■ ■■■■
document.getElementById("btn-update-title")
.addEventListener("click", function () {
 const pageTitleElement = document.getElementById("title-text");
 pageTitleElement.innerText = "bishal";
});
■ Step 4: Login Info Update
■■■■■ ■■■■■■ 'No user' → 'Login Sucessfull' ■■■■
document.getElementById("btn-login").addEventListener("click", function () {
 const userInfoEl = document.getElementById("user-info");
 userInfoEl.innerText = "Login Sucessfull";
});
■ Step 5: Input ■■■■ Value ■■■■■
input.value ■■■■ p ■■■■■■ ■■■ ■■■ ■■■
document.getElementById("btn-update").addEventListener("click", function () {
 const nameInput = document.getElementById("input-name");
 const name = nameInput.value;
 const nameP = document.getElementById("name");
 nameP.innerText = name;
});
■ Step 6: Comment Box
textarea ■■ ■■■■ → ■■■■ comment ■■■■■ ■■■■ ■■■ ■■■■
document.getElementById("btn-post-comment").addEventListener("click", function () {
 const commentTextBox = document.getElementById("comment-text-box");
 const newComment = commentTextBox.value;
 const commentContainer = document.getElementById("comment-container");
 const commentElement = document.createElement("p");
 commentElement.classList.add("comment");
 commentElement.innerText = newComment;
 commentContainer.appendChild(commentElement);
 commentTextBox.value = "";
});
■ Step 7: Event Delegation ■■■■ Item Remove
parent (ol) ■ event ■■■■■ ■■, child (li) ■■ ■■■■■ ■■■■ remove ■■■
document.getElementById("item-list").addEventListener("click", function (event) {
 event.target.parentNode.removeChild(event.target);
});
■ Step 8: ■■■■ Item Add
■■■■■■ ■■■■■ ■■■■ ■■■■ li ■■■■ ■■■■
document.getElementById("btn-add-item").addEventListener("click", function () {
 const ol = document.getElementById("item-list");
 const li = document.createElement("li");
 li.classList.add("item");
 li.innerText = "New item added";
 ol.appendChild(li);
});