fetch("profile.json")
  .then(response => response.json())
  .then(data => {

   document.querySelector("#fullName").textContent = data.eesnimi + " " + data.perekonnanimi;

   document.querySelector("#age").textContent = "Vanus: " + data.vanus;

   document.querySelector("#contactEmail").textContent = data.email;

  });