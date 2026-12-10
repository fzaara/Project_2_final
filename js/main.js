
console.log("1. main.js is running");
console.log("2. tourList:", document.querySelector("#tourList"));
console.log("3. save buttons:", document.querySelectorAll(".save-btn").length);

// Task 3: Dark mode toggle
const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.getAttribute("data-bs-theme") === "dark";

  root.setAttribute("data-bs-theme", isDark ? "light" : "dark");
  themeButton.textContent = isDark ? "Dark Mode" : "Light Mode";
});


//Task save button click event
const savedIds = [];
const savedCount = document.querySelector("#savedCount");
const tourList = document.querySelector("#tourList");

// Build one card from one object in the array
function cardHTML(t) {
    const isSaved = savedIds.includes(t.id);

    return `
        <div class="col-12 md:col-6 lg:col-4">
            <section class="card" style="max-width: 100%;">
                <img src="${t.image}" class="card-img-top" alt="${t.title}">
                <div class="card-body">
                    <h4 class="card-title">${t.title}</h4>
                    <p>${t.category} · ${t.year}</p>
                    <p class="card-text">${t.description}</p>
                    <p>Client: ${t.client} · Tools: ${t.tools}</p>

                    <button type="button"
                        class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}"
                        data-id="${t.id}"
                        aria-pressed="${isSaved}">
                        ${isSaved ? "Saved" : "Save"}
                    </button>
                </div>
            </section>
        </div>`;
}


// Put all the cards on the page
tourList.innerHTML = tours.map(cardHTML).join("");


tourList.addEventListener("click", (event) => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }

    savedCount.textContent = savedIds.length;
});



// Live character counter (only pages with #message) =====
const message = document.getElementById("message");
const messageCount = document.getElementById("messageCount");

if (message && messageCount) {
    function updateCount() {
        const max = message.maxLength;
        const length = message.value.length;
        messageCount.textContent = length + " / " + max;
        messageCount.style.color = length >= max ? "red" : "";
    }

    message.addEventListener("input", updateCount);
    updateCount();
}


const openStatus = document.getElementById("openStatus");
if (openStatus) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const open = day >= 1 && day <= 5 && hour >= 9 && hour < 17;
  openStatus.textContent = open ? "Open now" : "Closed";
}