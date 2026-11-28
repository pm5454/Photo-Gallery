const gallery = document.querySelector("#gallery");
const viewer = document.querySelector("#viewer");
const largePhoto = document.querySelector("#large-photo");
const counter = document.querySelector("#counter");

// These 30 fixed photo IDs keep our performance comparison fair.
const photoIds = Array.from({ length: 30 }, (_, index) => index + 10);

let currentIndex = 0;

// Default: lazy loading. ?mode=eager lets us test the "before" version.
const parameters = new URLSearchParams(window.location.search);
const loadingMode =
  parameters.get("mode") === "eager" ? "eager" : "lazy";

photoIds.forEach((id, index) => {
  const button = document.createElement("button");
  button.className = "photo";
  button.setAttribute("aria-label", `Enlarge photo ${index + 1}`);

  const image = document.createElement("img");

  // Set loading and dimensions before assigning the image URL.
  image.loading = loadingMode;
  image.width = 640;
  image.height = 480;
  image.alt = `Gallery photograph ${index + 1}`;
  image.src = `https://picsum.photos/id/${id}/640/480`;

  image.addEventListener("error", () => {
    image.alt = `Photo ${index + 1} unavailable. Click to try a larger version.`;
  });

  button.appendChild(image);
  gallery.appendChild(button);

  button.addEventListener("click", () => {
    showPhoto(index);
    viewer.showModal();
  });
});

function showPhoto(index) {
  // Wrap around when navigating past the first or last photo.
  currentIndex =
    (index + photoIds.length) % photoIds.length;

  largePhoto.alt = `Enlarged photograph ${currentIndex + 1}`;
  counter.textContent = `${currentIndex + 1} / ${photoIds.length}`;

  // Request the larger image only when someone opens it.
  largePhoto.src =
    `https://picsum.photos/id/${photoIds[currentIndex]}/1600/1200`;
}

largePhoto.addEventListener("error", () => {
  counter.textContent = "Photo unavailable. Try Next.";
});

document.querySelector("#close").addEventListener("click", () => {
  viewer.close();
});

document.querySelector("#previous").addEventListener("click", () => {
  showPhoto(currentIndex - 1);
});

document.querySelector("#next").addEventListener("click", () => {
  showPhoto(currentIndex + 1);
});

viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPhoto(currentIndex - 1);
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(currentIndex + 1);
  }
});
