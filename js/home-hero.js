const homeHero = document.querySelector(".home-hero");

function updateHeroPhoto() {
  const pageScroll = document.documentElement.scrollHeight - window.innerHeight;
  const fadeDistance = Math.min(homeHero.offsetHeight, pageScroll);
  if (fadeDistance <= 0) {
    homeHero.style.removeProperty("--hero-photo-opacity");
    return;
  }

  const progress = Math.max(0, Math.min(window.scrollY / fadeDistance, 1));
  const revealPoint = 0.3;
  const opacity = progress < revealPoint
    ? 0.15 + 0.85 * progress / revealPoint
    : (1 - progress) / (1 - revealPoint);
  homeHero.style.setProperty("--hero-photo-opacity", opacity);
}

window.addEventListener("scroll", updateHeroPhoto, { passive: true });
window.addEventListener("resize", updateHeroPhoto);
new ResizeObserver(updateHeroPhoto).observe(document.body);
updateHeroPhoto();
