import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState("");

  // Load from local storage
  useEffect(() => {
    const savedData = localStorage.getItem("validationFormData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("validationFormData", JSON.stringify(formData));
  }, [formData]);

  // --- NEW: Password Strength Evaluator Logic ---
  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (!password) return 0;
    
    if (password.length >= 8) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/\d/.test(password)) strength += 1;
    if (/[@$!%*?&]/.test(password)) strength += 1;
    
    return strength; // Returns a score from 0 to 5
  };

  const getStrengthDetails = (score) => {
    switch (score) {
      case 0: return { label: "", color: "transparent", width: "0%" };
      case 1:
      case 2: return { label: "Weak", color: "#ff4d4d", width: "33%" };
      case 3: return { label: "Fair", color: "#ffa64d", width: "66%" };
      case 4: 
      case 5: return { label: "Strong", color: "#2eb82e", width: "100%" };
      default: return { label: "", color: "transparent", width: "0%" };
    }
  };

  const strengthScore = calculatePasswordStrength(formData.password);
  const strengthDetails = getStrengthDetails(strengthScore);
  // ----------------------------------------------

  const validateField = (name, value) => {
    let error = "";

    if (!value.trim()) {
      return "This field is required";
    }

    if (name === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        error = "Enter a valid email address";
      }
    }

    if (name === "password") {
      const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

      if (!passwordPattern.test(value)) {
        error =
          "Password must have 8 characters, uppercase, lowercase, number and symbol";
      }
    }

    return error;
  };

  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    if (touched[name]) {
      setErrors({
        ...errors,
        [name]: validateField(name, value),
      });
    }

    setSuccess("");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched({
      ...touched,
      [name]: true,
    });

    setErrors({
      ...errors,
      [name]: validateField(name, value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      password: true,
    });

    const isValid = validateForm();

    if (!isValid) {
      setSuccess("");
      return;
    }

    setSuccess("Form submitted successfully!");
    localStorage.removeItem("validationFormData");

    setFormData({
      name: "",
      email: "",
      password: "",
    });

    setErrors({});
    setTouched({});
  };

  return (
    <div className="page">
      <div className="form-card">
        <h1>React Form Validation</h1>
        <p>Enter your details correctly to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.name && touched.name ? "input-error" : ""}
            />
            {errors.name && touched.name && (
              <span className="error">{errors.name}</span>
            )}
          </div>

          <div className="input-box">
            <label>Email Address</label>
            <input
              type="text"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.email && touched.email ? "input-error" : ""}
            />
            {errors.email && touched.email && (
              <span className="error">{errors.email}</span>
            )}
          </div>

          <div className="input-box">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create strong password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={
                errors.password && touched.password ? "input-error" : ""
              }
            />
            
            {/* NEW: Password Strength UI */}
            {formData.password && (
              <div className="strength-container">
                <div className="strength-bar-bg">
                  <div 
                    className="strength-bar-fill" 
                    style={{ 
                      width: strengthDetails.width, 
                      backgroundColor: strengthDetails.color 
                    }}
                  ></div>
                </div>
                <span className="strength-label" style={{ color: strengthDetails.color }}>
                  {strengthDetails.label}
                </span>
              </div>
            )}

            {errors.password && touched.password && (
              <span className="error">{errors.password}</span>
            )}
          </div>

          <button type="submit">Submit Form</button>

          {success && <div className="success">{success}</div>}
        </form>
      </div>
    </div>
  );
}

export default App;