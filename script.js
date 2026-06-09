const categories = {
"📑 Admission Documents": [,
    "Class 10 Marksheet",
    "Class 12 Marksheet",
    "Transfer Certificate (TC)",
    "Migration Certificate",
    "Character Certificate",
    "Passport Size Photos",
    "Aadhaar Card Copy",
    "Photocopies of All Documents"
],

  "🛏️ Sleep & Comfort": [
    "Bedsheets (2 sets)",
    "Pillow",
    "Pillow Covers",
    "Light Blanket",
    "Heavy Blanket",
    "Small Mirror",
  ],

  "🚿 Bathroom & Personal Care": [
    "Toothbrush",
    "Toothpaste",
    "Face Wash",
    "Soap",
    "Comb",
    "Hair Oil",
    "Moisturiser",
    "Sunscreen",
    "Body Lotion",
    "Deodorant / Perfume",
    "Bucket",
    "Mug",
    "Hand Wash",
    "Towel",
  ],

  "👕 Clothing & Laundry": [
    "Daily wear",
    "Innerwear",
    "Socks (3 pairs)",
    "Casual Shoes",
    "Hangers",
    "Mini Sewing Kit",
    "Safety Pins",
    "Belt",
    "Watch",
    "Sunglasses",
    "College Bag",
  ],

  "💻 Tech Essentials": [
    "Laptop",
    "Laptop Charger",
    "Laptop Sleeve",
    "Mouse",
    "Keyboard",
    "USB Hub",
    "Mouse Pad",
    "Extension Board",
    "Power Bank",
    "Charging Cables",
    "Headphones",
    "Pen Drive",
    "OTG Adapter",
  ],

  "📝 Study Essentials": [
    "Notebooks",
    "Pens",
    "Highlighters",
    "Sticky Notes",
    "File Folder",
    "Books",
  ],

  "🍜 Food & Kitchen": [
    "Water Bottle",
    "Coffee Mug",
    "Kettle",
    "Spoon",
    "Fork",
    "Plate",
    "Bowl",
    "Airtight Containers",
    "Dry Snacks",
    "Shopping Bag",
  ],

  "🏥 Health & First Aid": [
    "Thermometer",
    "ORS",
    "Band-Aids",
    "Pain Relief Medicine",
    "Cold & Flu Medicine",
    "Digestive Tablets",
    "Medicine Box",
  ],

  "🔒 Safety & Documents": [
    "Aadhaar Card",
    "Passport Photos",
    "College Documents",
    "Important Certificates",
    "Photocopies of Documents",
    "Document Folder",
    "Wallet",
    "ATM / Debit Card",
    "Emergency Cash",
    "Room Lock",
    "Extra Keys",
  ],

  "⭐ Most Forgotten Items": [
    "Nail Cutter",
    "Umbrella",
    "Scissors",
    "Ziplock Bags",
    "Extra Charging Cable",
    "Cloth Clips",
    "Tape",
    "Fevikwik",
    "Torch / Emergency Light",
  ],
};

const container = document.getElementById("checklist");

for (const category in categories) {
  const section = document.createElement("div");
  section.className = "category";

  const heading = document.createElement("h2");
  heading.textContent = category;

  section.appendChild(heading);

  categories[category].forEach((item) => {
    const div = document.createElement("div");
    div.className = "item";

    const savedData = localStorage.getItem(item);
    const parsed = savedData ? JSON.parse(savedData) : null;

    div.innerHTML = `
            <label>
                <input
                    type="checkbox"
                    data-item="${item}"
                    onchange="saveTime(this)"
                    ${parsed?.checked ? "checked" : ""}
                >
                ${item}
            </label>
            <span class="time">
                ${parsed?.time ? "✅ " + parsed.time : ""}
            </span>
        `;

    section.appendChild(div);
  });

  container.appendChild(section);
}
function saveTime(checkbox) {
  const itemName = checkbox.dataset.item;
  const timeSpan = checkbox.parentElement.parentElement.querySelector(".time");

  if (checkbox.checked) {
    const now = new Date().toLocaleString();

    timeSpan.textContent = " ✅ " + now;

    localStorage.setItem(
      itemName,
      JSON.stringify({
        checked: true,
        time: now,
      }),
    );
  } else {
    timeSpan.textContent = "";

    localStorage.removeItem(itemName);
  }

  updateProgress();
}

updateProgress();

function toggleTheme() {
  document.body.classList.toggle("dark");

  const btn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
}
function clearChecklist() {
  if (confirm("Clear all saved checklist data?")) {
    localStorage.clear();
    location.reload();
  }
}

function updateProgress() {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');

  const completed = document.querySelectorAll(
    'input[type="checkbox"]:checked',
  ).length;

  const total = Object.values(categories).flat().length;

  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("progressBar").style.width = percentage + "%";

  document.getElementById("progressText").textContent =
    `${completed} / ${total} Completed (${percentage}%)`;
}
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️ Light Mode";
}
document.getElementById("searchBox").addEventListener("input", function () {
  const search = this.value.toLowerCase();

  document.querySelectorAll(".category").forEach((category) => {
    let hasVisibleItem = false;

    category.querySelectorAll(".item").forEach((item) => {
      const text = item.textContent.toLowerCase();

      if (text.includes(search)) {
        item.style.display = "";
        hasVisibleItem = true;
      } else {
        item.style.display = "none";
      }
    });

    category.style.display = hasVisibleItem ? "" : "none";
  });
});

updateProgress();