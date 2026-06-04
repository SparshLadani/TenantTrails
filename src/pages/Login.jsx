import "./Auth.css";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

//moved this function outside so that it can be used while writing tests and its
//easy for me to use this function and write the tests!
export function validate(email, password) {
  const e = {};
  if (!email.includes("@")) e.email = "Invalid Email!";
  if (password.length < 6) e.password = "Password too short!";
  return e;
}

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const { setUser } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event){
    event.preventDefault();
    const e = validate(email, password);
    if(Object.keys(e).length > 0) { 
      setErrors(e); 
      return;
    }
    const rawName = email.split("@")[0];
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);

    setUser({ id: name, name, email });
    navigate("/dashboard");
  }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">TenantTrails</h1>
        <p className="auth-subtitle">See what past tenants had to say, before you sign.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@dal.ca"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-auth">Sign In</button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/signup">Create one</Link>
        </p>

        <div className="demo-hint">
          Demo: <strong>alex@dal.ca / password123</strong>
        </div>
      </div>
    </div>
  );
}

export default Login;
