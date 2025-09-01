const validPin = 1234;
document
  .getElementById("add-money-btn")
  .addEventListener("click", function name(e) {
    e.preventDefault();

    const bank = document.getElementById("bank").value;
    const accounNumber = document.getElementById("add-number").value;
    const amount = parseInt(document.getElementById("add-amount").value);
    const pin = parseInt(document.getElementById("add-pin").value);
    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );

    if (accounNumber.length < 11) {
      alert("invalid number");
      return;
    }
    if (pin !== validPin) {
      alert("plz enter valid pin");
      return;
    }
    const totalAvailableBalance = availableBalance + amount;
    document.getElementById("available-balance").innerText =
      totalAvailableBalance;
  });
//cash-out-money-feature//
document
  .getElementById("withdraw-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const amount = parseInt(document.getElementById("withdraw-amount").value);
    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );
    console.log(availableBalance);

    const totalAvailableBalance = availableBalance - amount;
    console.log(totalAvailableBalance);
    document.getElementById("available-balance").innerText =
      totalAvailableBalance;
  });

//toggling frature//
// document.getElementById("add-button").addEventListener("click", function () {
//   document.getElementById("cash-out-parent").style.display = "none";
//   document.getElementById("add-money-parent").style.display = "block";
// });
// document
//   .getElementById("cash-out-button")
//   .addEventListener("click", function () {
//     document.getElementById("add-money-parent").style.display = "none";
//     document.getElementById("cash-out-parent").style.display = "block";
//   });
// ------------------------------//
document.getElementById("add-button").addEventListener("click", function (e) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById("add-money-parent").style.display = "block";
});
document
  .getElementById("cash-out-button")
  .addEventListener("click", function (e) {
    const forms = document.getElementsByClassName("form");
    for (const form of forms) {
      form.style.display = "none";
    }
    document.getElementById("cash-out-parent").style.display = "block";
  });
document
  .getElementById("transfer-money-button")
  .addEventListener("click", function (e) {
    const forms = document.getElementsByClassName("form");
    for (const form of forms) {
      form.style.display = "none";
    }
    document.getElementById("transfer-money-parent").style.display = "block";
  });
