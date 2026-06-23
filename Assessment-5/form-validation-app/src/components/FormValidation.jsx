import { useState } from "react";
import InputField from "./InputField.jsx";
import PasswordStrength from "./PasswordStrength.jsx";
import SuccessMessage from "./SuccessMessage.jsx";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  getPasswordStrength,
} from "../utils/validation.js";
import "../styles/FormValidation.css";
import { saveDraft } from "../utils/storage.js";

function FormValidation() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const strength = getPasswordStrength(form.password);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return validateName(value);
      case "email":
        return validateEmail(value);
      case "password":
        return validatePassword(value);
      case "confirmPassword":
        return validateConfirmPassword(form.password, value);
      default:
        return "";
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (submitted || touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(
        form.password,
        form.confirmPassword
      ),
    };

    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });
    const dataSave = {
      name: form.name,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
    }
    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (!hasErrors) {
      setSubmitted(true);
      saveDraft(dataSave);
      return;
    }

    setSubmitted(false);
  };

  return (
    <div className="form-validation-wrapper">
      <form className="form-validation" onSubmit={handleSubmit} noValidate>
        <h1>Register</h1>

        <InputField
          label="Name"
          type="text"
          name="name"
          value={form.name}
          placeholder="Enter your name"
          error={touched.name ? errors.name : ""}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          placeholder="Enter your email"
          error={touched.email ? errors.email : ""}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          placeholder="Enter your password"
          error={touched.password ? errors.password : ""}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <PasswordStrength strength={strength} />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          placeholder="Confirm your password"
          error={touched.confirmPassword ? errors.confirmPassword : ""}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <button type="submit" className="submit-button">
          Create Account
        </button>

        {submitted && <SuccessMessage />}
      </form>
    </div>
  );
}

export default FormValidation;
