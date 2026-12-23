const { sendSuccess } = require("../../utils/response");
function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}
function createDepartmentController(service) {
  return {
    list: asyncHandler(async (req, res) => {
      const { items, pagination } = await service.list(req.query);
      sendSuccess(res, { data: items, pagination });
    }),
    getById: asyncHandler(async (req, res) => sendSuccess(res, { data: await service.getById(req.params.id) })),
    create: asyncHandler(async (req, res) => {
      const dept = await service.register(req.body);
      sendSuccess(res, { status: 201, message: "Department created", data: dept });
    }),
    replace: asyncHandler(async (req, res) => {
      const dept = await service.update(req.params.id, req.body);
      sendSuccess(res, { message: "Department replaced", data: dept });
    }),
    update: asyncHandler(async (req, res) => {
      const dept = await service.update(req.params.id, req.body, { partial: true });
      sendSuccess(res, { message: "Department updated", data: dept });
    }),
    remove: asyncHandler(async (req, res) => {
      const dept = await service.remove(req.params.id);
      sendSuccess(res, { message: "Department deleted", data: dept });
    }),
  };
}
module.exports = createDepartmentController;
