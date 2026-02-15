import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>AgroEye Login</h2>

      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username" required />
        <br /><br />

        <input type="password" placeholder="Password" required />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
