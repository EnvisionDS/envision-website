import "@/styles/torch.css";

// The torch: a soft light that follows the cursor (not on touch screens). The look is styles/torch.css.
// home: the homepage's torch (#torch), a glow and a faint dot grid seen only inside the beam, with a slight lag; moved by
//   lib/client/home.js, which also puts it out (.off) inside the first screen, where the lens is the light.
// Otherwise the other pages' torch (.torch), a single glow that lights up (.on) while the cursor is on the page; moved by
//   lib/client/service.js.
export default function Torch({ home = false }: { home?: boolean }) {
  if (home)
    return (
      <div id="torch" aria-hidden="true">
        <div className="torch-glow"></div>
        <div className="torch-grid"></div>
      </div>
    );
  return <div className="torch" aria-hidden="true"></div>;
}
