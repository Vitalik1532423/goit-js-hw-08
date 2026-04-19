// Add imports above this line
import { galleryItems } from './gallery-items.js';
// Change code below this line

console.log(galleryItems);
const galleryList = galleryItems
  .map(
    (item) => `
    <li>
        <a href="${item.original}">
            <img src="${item.preview}" alt="${item.description}" class="gallery__image "/>
        </a>
    </li>`,
  )
  .join("");
const list = document.querySelector(".gallery");
list.innerHTML = galleryList;


 const lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
});
