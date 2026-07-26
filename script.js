function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email == "" || password == ""){
        alert("Please fill all the fields.");
    }
    else{
        alert("Login Successful!");
    }

}

function googleSignup(){
    alert("Google Sign Up Button Clicked");
}

function searchMovie(){

    let movie = document.getElementById("search").value;

    if(movie==""){

        alert("Please enter a movie name.");

    }

    else{

        alert("Searching for: " + movie);

    }

}

function showJoinedDate() {
  const dateElement = document.getElementById("joinedDate");

  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("default", { month: "long" });
  const year = today.getFullYear();

  function getDaySuffix(d) {
    if (d > 3 && d < 21) return "th";
    switch (d % 10) {
      case 1: return "st";
      case 2: return "nd";
      case 3: return "rd";
      default: return "th";
    }
  }

  dateElement.textContent = `${day}${getDaySuffix(day)} ${month} ${year}`;
}

function showStarRating(rating, outOf = 5) {
  const starsContainer = document.getElementById("starRating");
  starsContainer.innerHTML = "";

  for (let i = 1; i <= outOf; i++) {
    const star = document.createElement("i");
    star.className = i <= rating ? "fa-solid fa-star" : "fa-regular fa-star";
    starsContainer.appendChild(star);
  }
}

function setupResumeButton() {
  const resumeBtn = document.getElementById("resumeBtn");

  resumeBtn.addEventListener("click", () => {
    alert("Resuming playback... 🎬");
  });
}

function setupSearchButton() {
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");

  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();

    if (query === "") {
      alert("Please type something to search!");
    } else {
      alert(`Searching for: "${query}"`);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  showJoinedDate();
  showStarRating(5);
  setupResumeButton();
  setupSearchButton();
});