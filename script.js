document.addEventListener("DOMContentLoaded", () => {
  // linked to index.html for enrollmentForm
  const form = document.getElementById("enrollmentForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Collecting form values
      const name = document.getElementById("name").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const email = document.getElementById("email").value.trim();
      const age = document.getElementById("age").value.trim();
      const birthday = document.getElementById("date").value.trim();

      // Get selected days from select multiple part
      const select = document.getElementById("preferedDays");
      const days = Array.from(select.selectedOptions).map(option => option.value);

      const quarters = ["Fall", "Winter", "Spring", "Summer"];
      const selectedQuarters = quarters.filter(q => document.getElementById(q).checked);

      // Prepare an object to br saved
      const formData = { name, email, days };

      // Save to localStorage as JSON string
      localStorage.setItem("formData", JSON.stringify(formData));

      // Redirecting to results.html
      window.location.href = "results.html";
    });
  }

  // Handle display on results.html
  const resultsDiv = document.getElementById("results");

  if (resultsDiv) {
    const storedData = JSON.parse(localStorage.getItem("formData"));

    if (storedData) {
      // display user data
      resultsDiv.innerHTML = `
        <p><strong>Name:</strong> ${storedData.name}</p>
        <p><strong>LastName:</strong> ${storedData.lastName}</p>
        <p><strong>Email:</strong> ${storedData.email}</p>
        <p><strong>Age:</strong> ${storedData.age}</p>
        <p><strong>Birthday:</strong> ${storedData.date}</p>
        <p><strong>Preferred Days:</strong> ${storedData.days.length > 0 ? storedData.days.join(", ") : "None selected"}</p>
      `;
    } else {
      resultsDiv.innerHTML = "<p>No data found.</p>";
    }
  }
});
