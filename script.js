// DOM references
const breedList = document.getElementById("breedList");
const errorBox = document.getElementById("error");
const detailsBox = document.getElementById("details");
const factsBox = document.getElementById("facts");

// -----------------------------
// PART 1 + PART 2
// Fetch all breeds and display them
// -----------------------------
fetch("https://dogapi.dog/api/v2/breeds")
  .then(response => {
    if (!response.ok) {
      throw new Error("Network response was not OK");
    }
    return response.json();
  })
  .then(data => {
    errorBox.textContent = ""; // clear errors

    data.data.forEach(breed => {
      const li = document.createElement("li");
      li.textContent = breed.attributes.name;

      // PART 4: Click to load details
      li.addEventListener("click", () => {
        getBreedDetails(breed.id);
      });

      breedList.appendChild(li);
    });
  })
  .catch(err => {
    errorBox.textContent = "Error fetching breeds: " + err.message;
  });


// -----------------------------
// PART 3
// Fetch detailed info for a breed
// -----------------------------
function getBreedDetails(id) {
  fetch(`https://dogapi.dog/api/v2/breeds/${id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch breed details");
      }
      return response.json();
    })
    .then(data => {
      const b = data.data.attributes;

      detailsBox.innerHTML = `
        <h2>${b.name}</h2>
        <p><strong>Description:</strong> ${b.description || "No description available."}</p>
        <p><strong>Life Expectancy:</strong> ${b.life?.min}–${b.life?.max} years</p>
        <p><strong>Male Weight:</strong> ${b.male_weight?.min}–${b.male_weight?.max} lbs</p>
        <p><strong>Female Weight:</strong> ${b.female_weight?.min}–${b.female_weight?.max} lbs</p>
      `;
    })
    .catch(err => {
      detailsBox.innerHTML = `<p style="color:red;">Error loading breed details: ${err.message}</p>`;
    });
}


// -----------------------------
// PART 5
// Fetch a dog fact
// -----------------------------
fetch("https://dogapi.dog/api/v2/facts")
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to fetch dog fact");
    }
    return response.json();
  })
  .then(data => {
    factsBox.textContent = data.data[0].attributes.body;
  })
  .catch(err => {
    factsBox.textContent = "Error loading dog fact: " + err.message;
  });
