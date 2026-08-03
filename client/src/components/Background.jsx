import "../styles/Background.css";

function Background() {
  return (
    <div className="bg-container">

      <div className="gradient-bg"></div>

      <div className="glow glow1"></div>
      <div className="glow glow2"></div>
      <div className="glow glow3"></div>

      <div className="fog fog1"></div>
      <div className="fog fog2"></div>

      <div className="particles">

        {[...Array(35)].map((_, i) => (
          <span key={i}></span>
        ))}

      </div>

    </div>
  );
}

export default Background;