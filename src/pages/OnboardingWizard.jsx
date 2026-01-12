import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../api/customerApi";

const OnboardingWizard = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    address: "",
    planType: "",
    connectionType: "",
    phone: "",
    email: "",
    createdByUsername: "",
  });

  const validate = () => {
    setError("");
    if (
      !form.name ||
      !form.address ||
      !form.planType ||
      !form.connectionType ||
      !form.phone ||
      !form.email ||
      !form.createdByUsername
    ) {
      setError("⚠️ All fields are required");
      return false;
    }
    return true;
  };

  const handleCreateCustomer = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      await createCustomer({
        name: form.name,
        address: form.address,
        planType: form.planType,
        connectionType: form.connectionType,
        phoneNumber: form.phone,
        email: form.email,
        createdByUsername: form.createdByUsername,
      });

      setStep(2);
    } catch (err) {
      console.error(err);
      setError("❌ Customer creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🧭 Customer Onboarding</h2>

      {error && <div style={styles.error}>{error}</div>}

      {step === 1 && (
        <>
          <input
            style={styles.input}
            placeholder="Customer Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <textarea
            style={styles.textarea}
            placeholder="Address"
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <select
            style={styles.select}
            onChange={(e) => setForm({ ...form, planType: e.target.value })}
          >
            <option value="">Select Plan</option>
            <option value="BASIC">BASIC</option>
            <option value="STANDARD">STANDARD</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>

          {/* ✅ CONNECTION TYPE (FIXED) */}
          <select
            style={styles.select}
            onChange={(e) =>
              setForm({ ...form, connectionType: e.target.value })
            }
          >
            <option value="">Select Connection Type</option>
            <option value="FTTH">FTTH</option>
            <option value="FTTB">FTTB</option>
            <option value="ENTERPRISE">ENTERPRISE</option>
          </select>

          <input
            style={styles.input}
            placeholder="Phone Number"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            style={styles.input}
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* ✅ CREATED BY USERNAME (FIXED) */}
          <input
            style={styles.input}
            placeholder="Created By (Username)"
            onChange={(e) =>
              setForm({ ...form, createdByUsername: e.target.value })
            }
          />

          <button
            style={styles.button}
            disabled={loading}
            onClick={handleCreateCustomer}
          >
            {loading ? "Creating..." : "Finish Onboarding"}
          </button>
        </>
      )}

      {step === 2 && (
        <div style={styles.successBox}>
          <h3>✅ Customer Created Successfully</h3>
          <button
            style={styles.button}
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default OnboardingWizard;


const styles = {
  container: {
    maxWidth: "560px",
    margin: "40px auto",
    padding: "36px",
    background: "linear-gradient(180deg, #020617, #020617)",
    borderRadius: "18px",
    boxShadow:
      "0 25px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
    color: "#e5e7eb",
    border: "1px solid rgba(255,255,255,0.06)",
  },

  title: {
    textAlign: "center",
    marginBottom: "28px",
    fontSize: "22px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    color: "#f8fafc",
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "14px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#f8fafc",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.25s ease",
  },

  textarea: {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "14px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#f8fafc",
    fontSize: "14px",
    resize: "none",
    minHeight: "80px",
    outline: "none",
    transition: "all 0.25s ease",
  },

  select: {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "14px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#f8fafc",
    fontSize: "14px",
    outline: "none",
    cursor: "pointer",
    transition: "all 0.25s ease",
  },

  button: {
    width: "100%",
    padding: "16px",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)",
    color: "#020617",
    fontWeight: "700",
    fontSize: "15px",
    border: "none",
    cursor: "pointer",
    marginTop: "18px",
    boxShadow:
      "0 10px 25px rgba(56,189,248,0.35)",
    transition: "all 0.25s ease",
  },

  buttonHover: {
    transform: "translateY(-1px)",
    boxShadow: "0 14px 35px rgba(56,189,248,0.45)",
  },

  error: {
    background: "rgba(220,38,38,0.15)",
    color: "#fecaca",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "14px",
    border: "1px solid rgba(220,38,38,0.35)",
    fontSize: "13px",
  },

  successBox: {
    textAlign: "center",
    padding: "28px",
  },
};
