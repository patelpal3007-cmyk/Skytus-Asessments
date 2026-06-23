import "../styles/PasswordStrength.css";

function PasswordStrength({ strength }) {
  let text = "Weak";

  if (strength >= 75) text = "Strong";
  else if (strength >= 50) text = "Medium";

  return (
    <div className="strength-box">
      <div className="strength-track">
        <div
          className="strength-fill"
          style={{ width: `${strength}%` }}
        ></div>
      </div>

      <p>Password Strength: {text}</p>
    </div>
  );
}

export default PasswordStrength;