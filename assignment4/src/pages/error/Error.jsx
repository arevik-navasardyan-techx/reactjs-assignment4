import { useNavigate } from "react-router-dom";
import "./Error.css";

export default function Error() {
  const navigate = useNavigate();
  return (
    <div className="error-container">
      <h1>Oops,</h1>
      <p>Sorry, this page doesn't exist</p>

      <button className="errorBtn" onClick={() => navigate("/")}>
        Go back
      </button>
    </div>
  );
}
