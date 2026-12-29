import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { homeForRole } from "../../auth/RequireRole";

export default function Home() {
  const { demoLogin } = useAuth();
  const navigate = useNavigate();
  const [busyRole, setBusyRole] = useState<"driver" | "host" | null>(null);
  const [error, setError] = useState("");

  const handleDemo = async (role: "driver" | "host") => {
    setBusyRole(role);
    setError("");
    try {
      const user = await demoLogin(role);
      navigate(homeForRole(user.role));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Demo login failed.");
    } finally {
      setBusyRole(null);
    }
  };

  return (
    <div className="home-minimal">
      <section className="home-intro">
        <span className="pill" style={{ background: "var(--lime)" }}>
          NXTCharge
        </span>
        <h1>Turn Homes into Charging Hubs.</h1>
        <p>
          Choose your workspace to discover neighborhood EV chargers or list your residential charger.
        </p>
      </section>

      {error && (
        <div className="banner-err" style={{ width: "100%" }}>
          <span>{error}</span>
          <button type="button" className="btn btn-sm" onClick={() => setError("")}>
            Dismiss
          </button>
        </div>
      )}

      <section className="home-entry-grid">
        <div className="card home-entry-card">
          <div>
            <div className="micro-label">EV Driver</div>
            <h2>Charge your EV</h2>
            <p>Find nearby chargers in 3D, check distance, and book a slot.</p>
          </div>
          <div className="home-entry-actions">
            <Link to="/login?role=driver" className="btn btn-dark">
              Sign in as Driver
            </Link>
            <Link to="/register/driver" className="btn">
              Sign up as Driver
            </Link>
            <div className="home-demo-divider">
              <div className="micro-label">Hackathon Demo · Instant Access</div>
              <button
                type="button"
                className="btn btn-lime"
                disabled={busyRole !== null}
                onClick={() => handleDemo("driver")}
              >
                {busyRole === "driver" ? "Opening Driver Demo…" : "Demo Login · EV Driver"}
              </button>
            </div>
          </div>
        </div>

        <div className="card home-entry-card">
          <div>
            <div className="micro-label">Homeowner · Charger Owner</div>
            <h2>Host a charger</h2>
            <p>List an existing charger or request a new home setup enquiry.</p>
          </div>
          <div className="home-entry-actions">
            <Link to="/login?role=host" className="btn btn-primary">
              Sign in as Host
            </Link>
            <Link to="/register/host" className="btn">
              Sign up as Host
            </Link>
            <div className="home-demo-divider">
              <div className="micro-label">Hackathon Demo · Instant Access</div>
              <button
                type="button"
                className="btn btn-lime"
                disabled={busyRole !== null}
                onClick={() => handleDemo("host")}
              >
                {busyRole === "host" ? "Opening Homeowner Demo…" : "Demo Login · Homeowner"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="home-trust-strip">
        <span>Seven types of charging spaces.</span>
        <span>·</span>
        <span>Before and after photos protect your charger; AI flags, a human decides.</span>
      </section>
    </div>
  );
}
