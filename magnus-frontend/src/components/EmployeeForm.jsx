// src/components/EmployeeForm.jsx
import { useState, useEffect } from "react";
import { countries } from "../data/countries";
import {
  validateDOB,
  validateEmail,
  validateMobile,
  validateSkills,
  validateRequired
} from "../utils/validation";
import { toast } from "react-toastify";

function EmployeeForm({ initialData = null, onSubmit }) {

  // -------------------------------
  // FORM STATE
  // -------------------------------
  const [form, setForm] = useState({
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    mobileRest: "",
    dob: "",
    gender: "",
    address: "",
    country: "",
    city: "",
    otherCity: "",
    skills: []
  });

  const [errors, setErrors] = useState({});
  const [cityOptions, setCityOptions] = useState([]);
  const [isOtherCity, setIsOtherCity] = useState(false);

  // email suggestion list
  const [emailSuggestions, setEmailSuggestions] = useState([]);

  const skillList = [
    "Java", "React", "SQL",
    "Communication", "Problem Solving", "Time Management"
  ];

  // -------------------------------
  // DATE FORMATTERS
  // -------------------------------
  const convertInputToBackend = (yyyy_mm_dd) => {
    if (!yyyy_mm_dd) return "";
    const [yyyy, mm, dd] = yyyy_mm_dd.split("-");
    return `${dd}-${mm}-${yyyy}`;
  };

  const convertBackendToInput = (dd_mm_yyyy) => {
    if (!dd_mm_yyyy) return "";
    const [dd, mm, yyyy] = dd_mm_yyyy.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  // -------------------------------
  // LOAD INITIAL DATA (Edit mode)
  // -------------------------------
  useEffect(() => {
    if (!initialData) return;

    const mapped = {
      id: initialData.id ?? null,
      firstName: initialData.firstName ?? "",
      lastName: initialData.lastName ?? "",
      email: initialData.email ?? "",
      mobileRest: initialData.mobile ?? "",
      dob: convertBackendToInput(initialData.dob),
      gender: initialData.gender ?? "",
      address: initialData.address ?? "",
      country: initialData.country ?? "",
      city: initialData.city ?? "",
      otherCity: "",
      skills: Array.isArray(initialData.skills)
        ? initialData.skills
        : typeof initialData.skills === "string"
        ? initialData.skills.split(",").map(s => s.trim())
        : []
    };

    setForm(mapped);

    // Check if city does not belong to provided country list
    const countryObj = countries.find(c => c.name === mapped.country);
    if (mapped.city && countryObj && !countryObj.cities.includes(mapped.city)) {
      setIsOtherCity(true);
      setForm(prev => ({ ...prev, otherCity: mapped.city, city: "" }));
    }
  }, [initialData]);

  // -------------------------------
  // PER-FIELD VALIDATION HANDLER
  // -------------------------------
  const handleBlur = (e) => {
    const { name, value } = e.target;

    const fieldErrors = validateField(name, value);

    setErrors(prev => {
      const updated = { ...prev };
      delete updated[name];

      if (name === "city" || name === "otherCity") {
        delete updated.city;
      }

      return { ...updated, ...fieldErrors };
    });

    if (name === "email") {
      setTimeout(() => setEmailSuggestions([]), 150);
    }
  };

  // -------------------------------
  // GENERAL CHANGE HANDLER
  // Removes error immediately while typing
  // -------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({ ...prev, [name]: value }));

    setErrors(prev => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });

    // Email suggestion logic
    if (name === "email") {
      if (!value.includes("@") && value.length > 0) {
        const domains = [
          "gmail.com", "yahoo.com", "outlook.com",
          "hotmail.com", "icloud.com", "protonmail.com"
        ];
        setEmailSuggestions(domains.map(d => `${value}@${d}`));
      } else {
        setEmailSuggestions([]);
      }
    }
  };

  // -------------------------------
  // MOBILE HANDLER
  // -------------------------------
  const handleMobileChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    setForm(prev => ({ ...prev, mobileRest: digits }));
    setErrors(prev => ({ ...prev, mobileRest: "" }));
  };

  // Validate mobile on blur only
const handleMobileBlur = () => {
  const err = validateField("mobileRest", form.mobileRest);
  setErrors(prev => ({
    ...prev,
    mobileRest: err.mobileRest || ""
  }));
};

  // -------------------------------
  // DOB CHANGE HANDLER
  // -------------------------------  

const handleDOBChange = (e) => {
  const value = e.target.value;

  // remove DOB error while typing valid-looking date
  setErrors(prev => {
    const newErr = { ...prev };
    delete newErr.dob;
    return newErr;
  });

  setForm(prev => ({ ...prev, dob: value }));
};

  // -------------------------------
  // SKILL TOGGLE
  // -------------------------------
  const handleSkillToggle = (skill) => {
    setForm(prev => {
      const updated = prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill];

      setErrors(prevErr => {
        const newErr = { ...prevErr };
        if (updated.length > 0) delete newErr.skills;
        else newErr.skills = "Select at least one skill";
        return newErr;
      });

      return { ...prev, skills: updated };
    });
  };

  // -------------------------------
  // SUGGESTION CLICK
  // -------------------------------
  const applySuggestion = (suggestion) => {
    setForm(prev => ({ ...prev, email: suggestion }));
    setEmailSuggestions([]);
  };

  // -------------------------------
  // COUNTRY → CITY UPDATE
  // -------------------------------
  useEffect(() => {
    if (!form.country) {
      setCityOptions([]);
      return;
    }

    const selected = countries.find(c => c.name === form.country);
    setCityOptions(selected?.cities || []);

    setForm(prev => ({ ...prev, city: "", otherCity: "" }));
    setIsOtherCity(false);
  }, [form.country]);

  // -------------------------------
  // VALIDATE WHOLE FORM BEFORE SUBMIT
  // -------------------------------
  const validateField = (name, value) => {
    const newErrors = {};

    if (name === "firstName") validateRequired(value, "firstName", newErrors);
    if (name === "lastName") validateRequired(value, "lastName", newErrors);
    if (name === "email") validateEmail(value, newErrors);
    if (name === "mobileRest") validateMobile(value, newErrors);
    if (name === "dob") validateDOB(value, newErrors);
    if (name === "gender") validateRequired(value, "gender", newErrors);
    if (name === "address") validateRequired(value, "address", newErrors);
    if (name === "country") validateRequired(value, "country", newErrors);
    if (name === "city" || name === "otherCity") validateRequired(value, "city", newErrors);

    return newErrors;
  };

  const validateForm = () => {
    const newErrors = {};

    validateRequired(form.firstName, "firstName", newErrors);
    validateRequired(form.lastName, "lastName", newErrors);

    if (!form.email) newErrors.email = "Email is required";
    else validateEmail(form.email, newErrors);

    validateMobile(form.mobileRest, newErrors);
    validateDOB(form.dob, newErrors);
    validateRequired(form.gender, "gender", newErrors);
    validateRequired(form.address, "address", newErrors);
    validateRequired(form.country, "country", newErrors);

    if (isOtherCity)
      validateRequired(form.otherCity, "city", newErrors);
    else
      validateRequired(form.city, "city", newErrors);

    validateSkills(form.skills, newErrors);

    return newErrors;
  };

  // -------------------------------
  // SUBMIT HANDLER
  // -------------------------------
  const handleSubmit = () => {
    const found = validateForm();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      toast.error("Please fix the errors");
      return;
    }

    const finalData = {
      id: form.id,
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      mobile: form.mobileRest,
      dob: convertInputToBackend(form.dob),
      gender: form.gender,
      address: form.address,
      country: form.country,
      city: isOtherCity ? form.otherCity : form.city,
      skills: form.skills.join(", ")
    };

    onSubmit(finalData);
  };

  // -------------------------------
  // RESET FORM
  // -------------------------------
  const handleReset = () => {
    setForm({
      id: null,
      firstName: "",
      lastName: "",
      email: "",
      mobileRest: "",
      dob: "",
      gender: "",
      address: "",
      country: "",
      city: "",
      otherCity: "",
      skills: []
    });
    setErrors({});
    setCityOptions([]);
    setIsOtherCity(false);
    setEmailSuggestions([]);
  };

  // =====================================================================
  // ========================== UI START ================================
  // =====================================================================

  return (
    <div className="container">
      <div className="card shadow-sm p-3 mb-5">
        <div className="card-header bg-white">
          <h4>{form.id ? "Edit Employee" : "Add Employee"}</h4>
        </div>

        <div className="card-body">

          {/* FIRST ROW */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label">First Name</label>
              <input
                name="firstName"
                className="form-control"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.firstName && <small className="text-danger">{errors.firstName}</small>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Last Name</label>
              <input
                name="lastName"
                className="form-control"
                value={form.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.lastName && <small className="text-danger">{errors.lastName}</small>}
            </div>

            {/* EMAIL + SUGGESTIONS */}
            <div className="col-md-4 position-relative">
              <label className="form-label">Email</label>
              <input
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="off"
              />
              {errors.email && <small className="text-danger">{errors.email}</small>}

              {emailSuggestions.length > 0 && (
                <ul
                  className="list-group position-absolute w-100 shadow-sm"
                  style={{ zIndex: 1000 }}
                >
                  {emailSuggestions.map((s, index) => (
                    <li
                      key={index}
                      className="list-group-item list-group-item-action"
                      style={{ cursor: "pointer" }}
                      onMouseDown={() => applySuggestion(s)}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* SECOND ROW */}
          <div className="row mb-3">

            {/* Mobile */}
            <div className="col-md-4">
              <label className="form-label">Mobile</label>
              <input
                name="mobileRest"
                className="form-control"
                value={form.mobileRest}
                maxLength={10}
                onChange={handleMobileChange}
                onBlur={handleMobileBlur}
              />
              {errors.mobileRest && <small className="text-danger">{errors.mobileRest}</small>}
            </div>

            {/* Gender */}
            <div className="col-md-4">
              <label className="form-label">Gender</label>
              <select
                name="gender"
                className="form-select"
                value={form.gender}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">--Select--</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              {errors.gender && <small className="text-danger">{errors.gender}</small>}
            </div>

            {/* DOB */}
            <div className="col-md-4">
              <label className="form-label">DOB</label>
              <input
                type="date"
                name="dob"
                className="form-control"
                value={form.dob}
                onChange={handleDOBChange}
                onBlur={handleBlur}
                min="1900-01-01"
                max={new Date().toISOString().split("T")[0]} // disable future dates
              />
              {errors.dob && <small className="text-danger">{errors.dob}</small>}
            </div>
          </div>

          {/* Address */}
          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea
              name="address"
              className="form-control"
              value={form.address}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.address && <small className="text-danger">{errors.address}</small>}
          </div>

          {/* COUNTRY / CITY */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label">Country</label>
              <select
                name="country"
                className="form-select"
                value={form.country}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">--Select--</option>
                {countries.map(c => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              {errors.country && <small className="text-danger">{errors.country}</small>}
            </div>

            <div className="col-md-4">
              <label className="form-label">City</label>

              {!isOtherCity ? (
                <select
                  name="city"
                  className="form-select"
                  value={form.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">--Select City--</option>
                  {cityOptions.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              ) : (
                <input
                  name="otherCity"
                  className="form-control"
                  value={form.otherCity}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              )}

              {errors.city && <small className="text-danger">{errors.city}</small>}
            </div>

            <div className="col-md-4 d-flex align-items-center">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={isOtherCity}
                onChange={setIsOtherCity.bind(null, !isOtherCity)}
              />
              <label>Other City</label>
            </div>
          </div>

          {/* SKILLS */}
          <label className="form-label">Skills</label>
          <div className="row mb-3">
            {skillList.map(skill => (
              <div key={skill} className="col-md-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={form.skills.includes(skill)}
                    onChange={() => handleSkillToggle(skill)}
                  />
                  <label className="form-check-label">{skill}</label>
                </div>
              </div>
            ))}
            {errors.skills && <small className="text-danger">{errors.skills}</small>}
          </div>
        </div>

        <div className="card-footer bg-white text-end">
          <button className="btn btn-success" onClick={handleSubmit}>
            {form.id ? "Update" : "Submit"}
          </button>
          <button className="btn btn-secondary ms-2" onClick={handleReset}>
            Reset
          </button>
        </div>

      </div>
    </div>
  );
}

export default EmployeeForm;
