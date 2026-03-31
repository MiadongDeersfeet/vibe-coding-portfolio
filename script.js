// 여기에 본인 앨범 정보를 채우면 됩니다 (총 6개 슬롯)
// - title: 곡/앨범 제목
// - artist: 아티스트 이름
// - image: 유튜브 썸네일 또는 직접 올린 앨범 커버 이미지 주소
// - youtubeUrl: 유튜브 링크
const albums = [
  {
    title: "주는 나의 빛",
    artist: "김현수",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%ED%98%84%EC%88%98+%EC%A3%BC%EB%8A%94+%EB%82%98%EC%9D%98+%EB%B9%9B.png",
    youtubeUrl: "https://youtu.be/VqytWUPTiGo?si=DNsnJSwqUJpJgQ49",
  },
  {
    title: "나의 사랑 어여쁜 자야",
    artist: "김현수",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%ED%98%84%EC%88%98+%EB%82%98%EC%9D%98+%EC%82%AC%EB%9E%91+%EC%96%B4%EC%97%AC%EC%81%9C+%EC%9E%90%EC%95%BC.png",
    youtubeUrl: "https://youtu.be/-BT0gVTPmis?si=tXMLo0xrAjAQFUtg",
  },
  {
    title: "하늘에선 주외에",
    artist: "김현수",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%ED%98%84%EC%88%98+%ED%95%98%EB%8A%98%EC%97%90%EC%84%A0+%EC%A3%BC%EC%99%B8%EC%97%90.png",
    youtubeUrl: "https://youtu.be/X02eLBeVVJ8",
  },
  {
    title: "불쏘시개",
    artist: "김민엽",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%EB%AF%BC%EC%97%BD+%EB%B6%88%EC%8F%98%EC%8B%9C%EA%B0%9C.png",
    youtubeUrl: "https://youtu.be/byKG94guBnw?si=8h2mQELPY_3SsJP-",
  },
  {
    title: "Bethesda",
    artist: "김미선",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%EB%AF%B8%EC%84%A0+5%EC%A7%91.png",
    youtubeUrl: "https://youtu.be/Siw9wvZIPj8?si=_JimrsFVeYOAWut6",
  },
  {
    title: "Dedication",
    artist: "김미선",
    image: "https://kh-3927.s3.ap-southeast-2.amazonaws.com/%EA%B9%80%EB%AF%B8%EC%84%A0+4%EC%A7%91.png",
    youtubeUrl: "https://youtu.be/pugkUNdM9AI?list=PLaLN1QV5dLCjB4ABKhkEaEP9qxoFTCxNW",
  },
];

const slider = document.getElementById("albumSlider");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
const socialLink = document.getElementById("socialLink");
const socialModal = document.getElementById("socialModal");
const socialModalClose = document.getElementById("socialModalClose");
const lessonInquiryLink = document.getElementById("lessonInquiryLink");
const lessonModal = document.getElementById("lessonModal");
const lessonModalClose = document.getElementById("lessonModalClose");
const lessonForm = document.getElementById("lessonForm");

let startIndex = 0;

function getItemsPerView() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 980) return 2;
  return 4;
}

function createAlbumCard(album) {
  const card = document.createElement("article");
  card.className = "album-card";
  card.setAttribute("role", "link");
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${album.title} 유튜브로 이동`);

  card.innerHTML = `
    <img class="album-cover" src="${album.image}" alt="${album.title} 앨범 커버" />
    <div class="album-info">
      <h3>${album.title}</h3>
      <p>${album.artist}</p>
    </div>
  `;

  const openYoutube = () => window.open(album.youtubeUrl, "_blank", "noopener");
  card.addEventListener("click", openYoutube);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openYoutube();
    }
  });

  return card;
}

function renderSlider() {
  const itemsPerView = getItemsPerView();
  slider.innerHTML = "";

  for (let i = 0; i < itemsPerView; i += 1) {
    const albumIndex = (startIndex + i) % albums.length;
    slider.appendChild(createAlbumCard(albums[albumIndex]));
  }
}

function moveNext() {
  startIndex = (startIndex + 1) % albums.length;
  renderSlider();
}

function movePrev() {
  startIndex = (startIndex - 1 + albums.length) % albums.length;
  renderSlider();
}

nextBtn.addEventListener("click", moveNext);
prevBtn.addEventListener("click", movePrev);
window.addEventListener("resize", renderSlider);

renderSlider();

function openLessonModal() {
  lessonModal.classList.add("open");
  lessonModal.setAttribute("aria-hidden", "false");
}

function closeLessonModal() {
  lessonModal.classList.remove("open");
  lessonModal.setAttribute("aria-hidden", "true");
}

function openSocialModal() {
  socialModal.classList.add("open");
  socialModal.setAttribute("aria-hidden", "false");
}

function closeSocialModal() {
  socialModal.classList.remove("open");
  socialModal.setAttribute("aria-hidden", "true");
}

socialLink.addEventListener("click", (event) => {
  event.preventDefault();
  openSocialModal();
});

socialModalClose.addEventListener("click", closeSocialModal);

socialModal.addEventListener("click", (event) => {
  if (event.target === socialModal) {
    closeSocialModal();
  }
});

lessonInquiryLink.addEventListener("click", (event) => {
  event.preventDefault();
  openLessonModal();
});

lessonModalClose.addEventListener("click", closeLessonModal);

lessonModal.addEventListener("click", (event) => {
  if (event.target === lessonModal) {
    closeLessonModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && socialModal.classList.contains("open")) {
    closeSocialModal();
  }

  if (event.key === "Escape" && lessonModal.classList.contains("open")) {
    closeLessonModal();
  }
});

lessonForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(lessonForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const subject = encodeURIComponent(`[레슨문의] ${name}님의 문의`);
  const body = encodeURIComponent(
    `이름: ${name}\n이메일: ${email}\n\n문의 내용:\n${message}`
  );

  window.location.href = `mailto:ani.ana.yungi@gmail.com?subject=${subject}&body=${body}`;
  closeLessonModal();
  lessonForm.reset();
});
