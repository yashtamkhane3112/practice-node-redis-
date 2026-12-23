function validateDepartmentInput(body, { partial = false } = {}) {
  const errors = [];
  if ((!partial || body.name !== undefined) && (typeof body.name !== "string" || body.name.trim() === "")) {
    errors.push("name is required");
  }
  return errors;
}
function validateDepartment(options) {
  return (req, res, next) => {
    const errors = validateDepartmentInput(req.body ?? {}, options);
    if (errors.length) return res.status(400).json({ success: false, message: "Validation failed", errors });
    next();
  };
}
module.exports = { validateDepartmentInput, validateDepartment };
