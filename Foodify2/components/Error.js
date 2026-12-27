import { useRouteError, Link } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  const statusLine =
    err?.status || err?.statusText
      ? `${err?.status ?? ""} ${err?.statusText ?? ""}`.trim()
      : err?.message || "An unexpected error occurred.";

  return (
    <div className="error-container">
      <h1>Oops! 😕</h1>
      <h2>Something went wrong.</h2>
      <h3>{statusLine}</h3>
      <p>
        <Link to="/" className="link">
          Back to Home
        </Link>
      </p>
    </div>
  );
};

export default Error;