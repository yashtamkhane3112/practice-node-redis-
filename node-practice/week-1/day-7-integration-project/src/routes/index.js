const { Router } = require("express");
const employeeRoutes = require("../modules/employees/employee.routes");
const departmentRoutes = require("../modules/departments/department.routes");
const router = Router();
router.use("/employees", employeeRoutes);
router.use("/departments", departmentRoutes);
module.exports = router;
