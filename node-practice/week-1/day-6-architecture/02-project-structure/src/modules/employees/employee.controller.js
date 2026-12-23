const { sendSuccess } = require("../../utils/response");
function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}
function createEmployeeController(service) {
  return {
    list: asyncHandler(async (req, res) => {
      const { items, pagination } = await service.list(req.query);
      sendSuccess(res, { data: items, pagination });
    }),
    getById: asyncHandler(async (req, res) => {
      sendSuccess(res, { data: await service.getById(req.params.id) });
    }),
    create: asyncHandler(async (req, res) => {
      const emp = await service.register(req.body);
      sendSuccess(res, { status: 201, message: "Employee created", data: emp });
    }),
    replace: asyncHandler(async (req, res) => {
      const emp = await service.update(req.params.id, req.body);
      sendSuccess(res, { message: "Employee replaced", data: emp });
    }),
    update: asyncHandler(async (req, res) => {
      const emp = await service.update(req.params.id, req.body, { partial: true });
      sendSuccess(res, { message: "Employee updated", data: emp });
    }),
    remove: asyncHandler(async (req, res) => {
      const emp = await service.remove(req.params.id);
      sendSuccess(res, { message: "Employee deleted", data: emp });
    }),
  };
}
module.exports = createEmployeeController;
