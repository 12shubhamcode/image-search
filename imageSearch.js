const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("search-btn");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("showMore-btn");

const ACCESS_KEY = "cOKxW6c6VtI-o4my7mghEGRnetVkcRJfCcs1LC6yez8";

let keyword = "";
let page = 1;

async function searchImages() {
  // get the keyword from the input box
  keyword = searchBox.value.trim();


 
  const url = `https://api.unsplash.com/search/photos?page=${page}&query=${encodeURIComponent(
    keyword
  )}&client_id=${ACCESS_KEY}&per_page=12`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Clear previous results if new search (page 1)
    if (page === 1) {
      searchResult.innerHTML = "";
    }

    const results = data.results;

    // handle no results
    if (results.length === 0 && page === 1) {
      searchResult.innerHTML = `<p>No images found for "${keyword}". Try another search.</p>`;
      showMoreBtn.style.display = "none";
      return;
    }

    // create image elements
    results.forEach((result) => {
      const image = document.createElement("img");
      image.src = result.urls.small;
      image.alt = result.alt_description || "Unsplash image";

      const imageLink = document.createElement("a");
      imageLink.href = result.links.html;
      imageLink.target = "_blank";
      imageLink.appendChild(image);

      searchResult.appendChild(imageLink);
    });

    // Show "Show More" button only if there are more pages
    showMoreBtn.style.display = data.total_pages > page ? "block" : "none";
  } catch (error) {
    console.error("Error fetching images:", error);
    searchResult.innerHTML =
      "<p>Something went wrong while fetching images. Please try again later.</p>";
  }
}


searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  page = 1;
  searchImages();
});


showMoreBtn.addEventListener("click", function () {
  page++;
  searchImages();
});

searchBox.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    page = 1;
    searchImages();
  }
});
