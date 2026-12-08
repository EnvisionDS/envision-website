import "@/styles/back-to-top.css";

// The back-to-top button on the homepage: it appears once you leave the first screen, and its ring fills with light as you
// scroll down the page. The look is styles/back-to-top.css; lib/client/home.js finds it by its id (toTop), shows it with
// .on, sets how far the ring has filled (--p, 0 to 1), and takes you back to the top.
export default function BackToTop() {
  return (
    <button className="back-to-top" id="toTop" type="button" aria-label="Back to top" title="Back to top">
      {" "}
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle className="back-to-top__track" cx="24" cy="24" r="21" />
        <circle className="back-to-top__fill" cx="24" cy="24" r="21" pathLength="100" />
        <path className="back-to-top__arrow" d="M24 31V17M17.5 23.5 24 17l6.5 6.5" />
      </svg>{" "}
    </button>
  );
}
