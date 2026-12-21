import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container py-5 text-center">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Back to store</Link>
    </section>
  );
}

export default NotFound;
