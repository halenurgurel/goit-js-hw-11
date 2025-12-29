import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

import warningIcon from "./img/warning.svg";

const form = document.querySelector("form");
const input = document.querySelector("input");
const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader-container");

const API_KEY = "53924687-b44856628e08e8da659106943";

let lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchKeyword = input.value.trim();
  console.log("Aranan kelime", searchKeyword);

  const url = `https://pixabay.com/api/?key=${API_KEY}&q=${searchKeyword}&image_type=photo&orientation=horizontal&safesearch=true`; // ? Sorgu parametresinin başladığını & ise parametreleri ayırır.

  if (searchKeyword === "") {
    iziToast.error({
      message: `Please search a word!`,
      position: "topRight",
      backgroundColor: "#EF4040",
      messageColor: "#FAFAFB",
      messageSize: "16px",
      iconUrl: warningIcon,
      maxWidth: 432,
      progressBarColor: "#B51B1B",
      displayMode: 2,
      close: true,
      closeOnEscape: true,
      closeOnclick: true,
      onOpening: function (instance, toast) {
        toast.style.borderBottom = "2px solid #FFBEBE";
      },
    });
    return;
  }

  gallery.innerHTML = "";
  loader.style.display = "flex"; //loader görünür olur

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.status);
      }
      return response.json();
    })
    .then((data) => {
      //backend boş dizi döndürürse (resim bulunamadıysa)
      if (data.hits.length === 0) {
        //kaç image olduğunu görüntülüyoruz data.hits.length
        iziToast.error({
          message: `Sorry, there are no images matching your search query. Please try again!`,
          position: "topRight",
          backgroundColor: "#EF4040",
          messageColor: "#FAFAFB",
          messageSize: "16px",
          iconUrl: warningIcon,
          maxWidth: 432,
          progressBarColor: "#B51B1B",
          displayMode: 2,
          close: true,
          closeOnEscape: true,
          closeOnclick: true,
          onOpening: function (instance, toast) {
            toast.style.borderBottom = "2px solid #FFBEBE";
          },
        });
        return;
      }
      const markup = data.hits
        .map((image) => {
          return `
        <li class="gallery-item">
          <a class="gallery-link" href="${image.largeImageURL}">
          <img
            class="gallery-image"
            src="${image.webformatURL}"
            alt="${image.tags}"
          />
          </a>
          <div class="info">
            <p class="info-item"><b>Likes</b>${image.likes}</p>
            <p class="info-item"><b>Views</b>${image.views}</p>
            <p class="info-item"><b>Comments</b>${image.comments}</p>
            <p class="info-item"><b>Downloads</b>${image.downloads}</p>
          </div>
        </li>`;
        })
        .join("");
      gallery.innerHTML = markup;

      lightbox.refresh();
    })
    .catch((error) => {
      console.log(`Error occurred: `, error);
      iziToast.error({
        message: `An error occurred, please try again later!`,
      });
    })
    .finally(() => {
      loader.style.display = "none"; // loader kaybolur
    });
});
