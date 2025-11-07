const API_KEY = "16d70294c78a7d30cb9de91ea7c1c282"; // <-- replace with your GNews API key
const BASE_URL = "https://gnews.io/api/v4";

const newsContainer = document.getElementById("newsContainer");
const searchForm = document.getElementById("searchForm");
const searchText = document.getElementById("searchText");
const yearSpan = document.getElementById("year");

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// 🗓️ Get today's date in IST
function getTodayDateIST() {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffset);
  return istDate.toISOString().split("T")[0];
}

// 📰 Fetch News
async function fetchNews(query = "India") {
  try {
    const today = getTodayDateIST();
    const url = `${BASE_URL}/search?q=${encodeURIComponent(
      query
    )}&lang=en&country=in&max=20&from=${today}&apikey=${API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.articles || data.articles.length === 0) {
      newsContainer.innerHTML =
        "<h4 class='text-center mt-5'>No fresh news found today 😕</h4>";
      return;
    }

    displayNews(data.articles);
  } catch (error) {
    console.error("Error fetching news:", error);
    newsContainer.innerHTML =
      "<h4 class='text-center mt-5 text-danger'>Error loading news. Try again later!</h4>";
  }
}

// 🖼️ Display News
function displayNews(articles) {
  newsContainer.innerHTML = "";
  articles.forEach((article) => {
    const card = document.createElement("div");
    card.className = "col-md-4";
    card.innerHTML = `
      <div class="card h-100 shadow">
        <img src="${article.image || "https://via.placeholder.com/400"}" class="card-img-top" alt="news">
        <div class="card-body">
          <h5 class="card-title">${article.title}</h5>
          <p class="card-text">${article.description || ""}</p>
          <a href="${article.url}" target="_blank" class="btn btn-warning">Read More</a>
        </div>
        <div class="card-footer text-muted small">
          ${new Date(article.publishedAt).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
          })}
        </div>
      </div>
    `;
    newsContainer.appendChild(card);
  });
}

// 🔍 Search
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = searchText.value.trim();
  if (query) fetchNews(query);
  searchText.value = "";
});

// 🗂️ Navbar categories
document.getElementById("india").addEventListener("click", () => fetchNews("India"));
document.getElementById("technology").addEventListener("click", () => fetchNews("Technology"));
document.getElementById("sports").addEventListener("click", () => fetchNews("Sports"));
document.getElementById("business").addEventListener("click", () => fetchNews("Business"));

// 🏁 Load India news on start
fetchNews("India");
