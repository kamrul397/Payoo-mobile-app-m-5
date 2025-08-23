document.getElementById("loginButton").addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 17483009777;
  const pin = 1234;
  const inputMobile = document.getElementById("mobileNumber").value;
  const inputPin = document.getElementById("pin").value;
  const mobileNumberConvert = parseInt(inputMobile);
  const pinConvert = parseInt(inputPin);

  if (mobileNumberConvert === mobileNumber && pinConvert === pin) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid mobile number or PIN. Please try again.");
  }
});
