
const API_URL = "https://api.spaceflightnewsapi.net/v4/articles/?limit=10";

const newsContainer = document.getElementById("newsContainer");
const statusMessage = document.getElementById("statusMessage");
const refreshButton = document.getElementById("refreshButton");
const searchInput = document.getElementById("searchInput");

let articles = [];

// Preluarea articolelor din API
async function loadNews() {
    try {
        statusMessage.textContent = "Se încarcă știrile...";
        refreshButton.disabled = true;

        console.log("Se solicită date de la API...");

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Eroare HTTP: ${response.status}`);
        }

        const data = await response.json();

        console.log("Date primite de la API:", data);

        articles = data.results;

        displayNews(articles);

        statusMessage.textContent =
            `Au fost încărcate ${articles.length} articole.`;

    } catch (error) {
        console.error("Eroare la preluarea știrilor:", error);

        statusMessage.textContent =
            "Nu s-au putut încărca știrile. Verifică conexiunea și încearcă din nou.";

        newsContainer.innerHTML = "";

    } finally {
        refreshButton.disabled = false;
    }
}

// Afișarea articolelor
function displayNews(newsList) {
    newsContainer.innerHTML = "";

    if (newsList.length === 0) {
        newsContainer.textContent = "Nu au fost găsite articole.";
        return;
    }

    newsList.forEach(article => {
        const card = document.createElement("article");
        card.className = "news-card";

        const image = document.createElement("img");
        image.src = article.image_url;
        image.alt = article.title;
        image.loading = "lazy";

        image.onerror = () => {
            image.style.display = "none";
        };

        const title = document.createElement("h3");
        title.textContent = article.title;

        const summary = document.createElement("p");
        summary.textContent = article.summary || "Fără rezumat disponibil.";

        const source = document.createElement("p");
        source.textContent = `Sursa: ${article.news_site}`;

        const date = document.createElement("p");
        date.textContent = new Date(article.published_at)
            .toLocaleDateString("ro-RO");

        const link = document.createElement("a");
        link.href = article.url;
        link.textContent = "Citește articolul";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(image, title, summary, source, date, link);
        newsContainer.appendChild(card);
    });
}

// Căutarea articolelor
searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm)
    );

    displayNews(filteredArticles);
});

// Actualizarea știrilor
refreshButton.addEventListener("click", loadNews);

// Încărcarea inițială
loadNews();
