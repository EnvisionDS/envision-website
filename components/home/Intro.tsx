import "@/styles/intro.css";

// The homepage's opening: in a dark room the Envision mark builds itself, its eight rings fly out and become the eight
// letters of "Envision", and the word docks onto the nav bar's wordmark. The look is styles/intro.css; the motion is
// lib/client/home.js, which finds the pieces by id (intro, stage, introWord), builds the mark and the rings inside the
// stage, and marks each step on #intro (mark-on, mark-still, docking, unveil, gone). Coming back from another page, or
// arriving on a link to a section, skips it (app/page.tsx sets data-skip-intro on <html> before the first paint).
export default function Intro() {
  return (
    <div id="intro" aria-hidden="true">
      <div id="introBg"></div>
      <div id="stage">
        <div id="introWord"></div>
      </div>
    </div>
  );
}
