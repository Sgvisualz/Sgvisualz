// LENIS SMOOTH SCROLL (Codrops feel)
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// PARALLAX SCALE EFFECT
gsap.utils.toArray(".section").forEach((section) => {
  const img = section.querySelector("img");

  gsap.fromTo(
    img,
    { scale: 1.2 },
    {
      scale: 1,
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
});

// FADE-IN ON SCROLL
gsap.utils.toArray(".section").forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 80%",
    onEnter: () => section.classList.add("visible"),
  });
});
