const { Router } = require("express");
const employeeRoutes = require("../modules/employees/employee.routes");
const router = Router();
router.use("/employees", employeeRoutes);
module.exports = router;
