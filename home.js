const validPin = 1234;

document
  .getElementById("addMoneyButton")
  .addEventListener("click", function (e) {
    e.preventDefault();
    console.log("Add Money button clicked");

    const bank = document.getElementById("bankSelect").value;
    const accountNumber = document.getElementById("bankAccountNumber").value;
    const amount = parseInt(document.getElementById("addAmount").value);
    const pin = parseInt(document.getElementById("pinNumber").value);
    const availableBalance = parseInt(
      document.getElementById("availableBalance").innerText
    );

    if (accountNumber.length !== 11) {
      alert("Account number must be 11 digits");
      return;
    }
    if (pin !== validPin) {
      alert("Invalid PIN");
      return;
    }
    const newBalance = availableBalance + amount;

    document.getElementById("availableBalance").innerText = newBalance;

    console.log(newBalance);
  });
