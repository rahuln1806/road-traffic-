//import { useNavigate } from "react-router-dom";
import "../style.css";

function Login() {
  //const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="center">
      <h1>🚦 AI Traffic Control</h1>
      <input placeholder="Username" />
      <input placeholder="Password" type="password" />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;