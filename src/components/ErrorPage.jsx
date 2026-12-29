
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="text-center max-w-lg">

        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-primary">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        <p className="text-base-content/60 mt-4 leading-relaxed">
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="btn btn-primary mt-8 rounded-full px-8"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
};

export default ErrorPage;
