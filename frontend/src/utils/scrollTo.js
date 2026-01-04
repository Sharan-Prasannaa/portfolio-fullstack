// export function scrollToId(id) {
//   const el = document.getElementById(id);
//   if (el) {
//     el.scrollIntoView({ behavior: "smooth" });
//   }
// }

export function scrollToId(id) {
  const element = document.getElementById(id);
  if (!element) return;

  const navHeight =
    (document.querySelector(".custom-navbar")?.offsetHeight || 90) - 50;
    console.log("Navbar height:", navHeight);

  const yOffset = -navHeight;
  const y =
    element.getBoundingClientRect().top +
    window.pageYOffset +
    yOffset;
  console.log("Scrolling to:", id, "at position:", y);
  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
}
