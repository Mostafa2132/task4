// Sample JavaScript for Personal Blog functionality

// Check for saved theme in localStorage

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  document.getElementById("darkModeToggle").textContent = "🌞";
}
// Sample blog posts data
const posts = [
  {
    title: "The Future of Tech",
    category: "Tech",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    desc: "Exploring AI and next-gen tech.",
    date: "2025-09-01",
  },
  {
    title: "Traveling to Japan",
    category: "Travel",
    img: "https://images.unsplash.com/photo-1549693578-d683be217e58",
    desc: "Discovering Tokyo and Kyoto.",
    date: "2025-08-15",
  },
  {
    title: "Healthy Food Tips",
    category: "Food",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    desc: "Eat smart, live long.",
    date: "2025-07-20",
  },
  {
    title: "React vs Vanilla JS",
    category: "Tech",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    desc: "Comparing frameworks.",
    date: "2025-06-05",
  },
  {
    title: "Backpacking in Europe",
    category: "Travel",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    desc: "A budget-friendly journey.",
    date: "2025-05-10",
  },
  {
    title: "Top 5 Vegan Meals",
    category: "Food",
    img: "https://images.unsplash.com/photo-1521302080373-3a28fa4fbf4d",
    desc: "Delicious and healthy recipes.",
    date: "2025-04-22",
  },
  {
    title: "AI in Healthcare",
    category: "Tech",
    img: "https://images.unsplash.com/photo-1581090464573-6a3c4a2767b3",
    desc: "How artificial intelligence is revolutionizing medicine.",
    date: "2025-03-12",
  },
  {
    title: "Exploring the Sahara Desert",
    category: "Travel",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    desc: "Adventure across endless golden sands.",
    date: "2025-02-28",
  },
  {
    title: "Mediterranean Diet Secrets",
    category: "Food",
    img: "https://images.unsplash.com/photo-1551218808-94e220e084d2",
    desc: "Why this diet is considered the healthiest.",
    date: "2025-01-15",
  },
  {
    title: "Web3: Beyond Cryptocurrency",
    category: "Tech",
    img: "https://images.unsplash.com/photo-1620121692029-d5d92e6a8ec0",
    desc: "Understanding blockchain and decentralized apps.",
    date: "2024-12-30",
  },
];

// State variables
let currentCategory = "all";
let currentPage = 1;
const postsPerPage = 6;
let filteredPosts = [...posts];

// Functions to render posts, filter, search, and paginate
function renderPosts() {
  const postContainer = document.getElementById("postContainer");
  postContainer.innerHTML = "";

  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const visiblePosts = filteredPosts.slice(start, end);

  visiblePosts.forEach((post) => {
    const card = document.createElement("div");
    card.className =
      "bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 animate-fadeIn";
    card.innerHTML = `
          <img src="${post.img}" alt="${post.title}" class="w-full h-52 object-cover">
          <div class="p-5">
            <h3 class="text-lg font-bold mb-2">${post.title}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">${post.desc}</p>
            <span class="text-xs text-gray-500 dark:text-gray-400 mt-2 block">${post.date}</span>
          </div>
        `;
    postContainer.appendChild(card);
  });

  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = end >= filteredPosts.length;
}

// Filter and Search Functions
function filterPosts(category) {
  currentCategory = category;
  currentPage = 1;
  searchPosts();
}

// Search Function
function searchPosts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  filteredPosts = posts.filter((post) => {
    const matchCategory =
      currentCategory === "all" || post.category === currentCategory;
    const matchTitle = post.title.toLowerCase().includes(query);
    return matchCategory && matchTitle;
  });
  currentPage = 1;
  renderPosts();
}
// Pagination Functions
function nextPage() {
  currentPage++;
  renderPosts();
}

function prevPage() {
  currentPage--;
  renderPosts();
}

// Dark Mode Toggle
function toggleDarkMode() {
  const html = document.documentElement;
  const btn = document.getElementById("darkModeToggle");
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    btn.textContent = "🌞";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
}

renderPosts();
