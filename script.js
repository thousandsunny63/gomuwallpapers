let wallpapers = [];
let activeCrew = "";

// Fetch JSON data
fetch("wallpapers.json")
  .then(res => res.json())
  .then(data => {
    wallpapers = data;
    renderWallpapers(wallpapers);
  });

// Render wallpapers
function renderWallpapers(data) {
  const grid = document.getElementById("wallpaperGrid");
  grid.innerHTML = "";

  data.forEach(w => {
    grid.innerHTML += `
      <div class="wallpaper-card">
        <img src="${w.sizes['1080p']}" alt="${w.name}">
        <div class="download-box">
          <a href="${w.sizes['720p']}" download>Mobile</a>
          <a href="${w.sizes['1080p']}" download>HD</a>
          <a href="${w.sizes['4k']}" download>4K</a>
        </div>
      </div>
    `;
  });
}

// Crew filter
function filterCrew(crew) {
  activeCrew = crew;
  const filtered = wallpapers.filter(w => w.crew === crew);
  renderWallpapers(filtered);
  window.scrollTo({ top: 400, behavior: "smooth" });
}

// Search
document.getElementById("searchInput").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = wallpapers.filter(w =>
    w.name.toLowerCase().includes(value) &&
    (activeCrew === "" || w.crew === activeCrew)
  );
  renderWallpapers(filtered);
});