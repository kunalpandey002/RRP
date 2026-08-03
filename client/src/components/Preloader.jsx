import "../styles/Loader.css";

function Preloader() {

  return (

    <div className="loader">

      <div className="loader-overlay"></div>

      <div className="loader-content">

        <div className="rail-circle">

          <div className="rail-ring"></div>

          <div className="rail-ring ring2"></div>

          <div className="rail-ring ring3"></div>

        </div>

        <h1 className="loader-title">
          XERO.22
        </h1>

        <p className="loader-text">
          Initializing Railway Experience...
        </p>

        <div className="loading-line">

          <span></span>

        </div>

      </div>

    </div>

  );

}

export default Preloader;