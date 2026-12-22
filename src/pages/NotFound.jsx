import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-message">
      <div className="container not-found-layout">
        <div className="not-found-copy">
          <p className="not-found-eyebrow">PAGE NOT FOUND</p>
          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-title" id="not-found-message">
            Lost in the digital space.
          </h2>
          <p className="not-found-description">
            The page you’re looking for doesn’t exist or may have moved.
          </p>
          <Link className="not-found-link" to="/">
            Back to store
          </Link>
        </div>

        <div className="not-found-art" aria-hidden="true">
          <span className="not-found-orbit not-found-orbit-outer" />
          <span className="not-found-orbit not-found-orbit-inner" />
          <span className="not-found-shape not-found-shape-circle" />
          <span className="not-found-shape not-found-shape-square" />
          <span className="not-found-shape not-found-shape-dot" />
          <span className="not-found-art-center">404</span>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
