export const fieldLabels = {
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  mobileRest: "Mobile Number",
  dob: "Date of Birth",
  gender: "Gender",
  address: "Address",
  country: "Country",
  city: "City",
};

export function validateRequired(value, key, errors) {
  const label = fieldLabels[key] || key;

  if (!value || value.toString().trim() === "") {
    errors[key] = `${label} is required`;
  }
}

export function validateEmail(value, errors) {
  if (!value || value.trim() === "") {
    errors.email = "Email is required";
    return;
  }

  // Strong email regex
  const emailRegex =
    /^[a-zA-Z0-9._%+-]+@(?!.*\.\.)[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!emailRegex.test(value)) {
    errors.email = "Enter a valid email format";
  }
}


export function validateMobile(mobile, errors) {
  if (!mobile || mobile.trim() === "") {
    errors.mobileRest = "Mobile Number is required";
    return;
  }
  if (mobile.length !== 10) {
    errors.mobileRest = "Mobile Number must be 10 digits";
  }
}

export function validateDOB(dob, errors) {
  if (!dob) {
    errors.dob = "Date of Birth is required";
    return;
  }

  const selectedDate = new Date(dob);
  const minDate = new Date("1899-12-31");
  const today = new Date();

  selectedDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  if (selectedDate < minDate) {
    errors.dob = "DOB cannot be before Jan 1, 1900";
  }
  else if (selectedDate > today) {
    errors.dob = "DOB cannot be in the future";
  }
}

export function validateSkills(skills, errors) {
  if (!skills || skills.length === 0) {
    errors.skills = "Select at least one skill";
  }
}
