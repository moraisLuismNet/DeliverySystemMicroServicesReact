import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="container mt-5 text-center">
      <h1 className="display-4">Welcome to DeliverySystem</h1>
      <p className="lead">Order food from your favorite restaurants</p>
      <div className="mt-4">
        <Link to="/delivery/restaurants" className="btn btn-primary btn-lg me-3">
          Browse Restaurants
        </Link>
        <Link to="/auth/login" className="btn btn-outline-secondary btn-lg">
          Login
        </Link>
      </div>
    </div>
  );
}
