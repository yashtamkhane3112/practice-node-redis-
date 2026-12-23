// Dependency wiring (DI) happens here: repository -> service -> controller.
const { Router } = require("express");
const EmployeeRepository = require("./employee.repository");
const EmployeeService = require("./employee.service");
const createEmployeeController = require("./employee.controller");
const { validateEmployee } = require("../../validators/employee.validator");
const service = new EmployeeService(new EmployeeRepository());
const controller = createEmployeeController(service);
const router = Router();
router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", validateEmployee(), controller.create);
router.put("/:id", validateEmployee(), controller.replace);
router.patch("/:id", validateEmployee({ partial: true }), controller.update);
router.delete("/:id", controller.remove);
module.exports = router;
