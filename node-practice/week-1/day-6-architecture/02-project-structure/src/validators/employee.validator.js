const { DEPARTMENTS } = require("../constants");
function validateEmployeeInput(body, { partial = false } = {}) {
  const errors = [];
  const required = (field) => !partial || body[field] !== undefined;
  if (required("name") && (typeof body.name !== "string" || body.name.trim() === "")) errors.push("name is required");
  if (required("email") && !/^\S+@\S+\.\S+$/.test(body.email ?? "")) errors.push("a valid email is required");
  if (required("salary") && (Number.isNaN(Number(body.salary)) || Number(body.salary) < 0)) errors.push("salary must be a non-negative number");
  if (body.department !== undefined && !Object.values(DEPARTMENTS).includes(body.department)) {
    errors.push(`department must be one of: ${Object.values(DEPARTMENTS).join(", ")}`);
  }
  return errors;
}
function validateEmployee(options) {
  return (req, res, next) => {
    const errors = validateEmployeeInput(req.body ?? {}, options);
    if (errors.length) {
      return res.status(400).json({ success: false, message: "Validation failed", errors });
    }
    next();
  };
}
module.exports = { validateEmployeeInput, validateEmployee };
