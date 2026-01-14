import './App.css';
import image1 from './image1.png';
import image2 from './image2.png';
import image3 from './image3.png';

function App() {
  return (
    <div className="page">
      <div className="card">
        <div className="eyebrow">Suprisee for My Babyyyyy</div>
        <h1>Will you go on a date with me?</h1>
        <p className="lead">
          Babyyyyyyyyyyyyy My cutuuuu &lt;3 Ek Chotuuu si dateee par will you come with me plEaseeeee??
        </p>
        <div className="details">
          <div className="detail">
            <span className="pill">When</span>
            <div className="detail-main">Tomorrow (Jan 15, 2026)</div>
            <div className="detail-sub">12:30 PM sharp</div>
          </div>
          <div className="detail">
            <span className="pill">Where</span>
            <div className="detail-main">It&apos;s a surprise ✨</div>
            <div className="detail-sub">I&apos;ll whisk you away</div>
          </div>
        </div>
        <div className="cta-row">
          <button className="cta primary whatsapp">
            <span className="bubble">Yes, I&apos;m in!</span>
            <span className="subtext">(Reply yess on whatsappp)</span>
          </button>
          <span className="no-option">No (you can&apos;t pick this)</span>
        </div>
        <div className="photo-row">
          <figure className="photo-slot real">
            <img src={image1} alt="Us together 1" className="photo" />
          </figure>
          <figure className="photo-slot real">
            <img src={image2} alt="Us together 2" className="photo" />
          </figure>
          <figure className="photo-slot real">
            <img src={image3} alt="Us together 3" className="photo" />
          </figure>
        </div>
        <p className="footer-note">I can&apos;t wait to see you. 💖</p>
      </div>
    </div>
  );
}

export default App;
