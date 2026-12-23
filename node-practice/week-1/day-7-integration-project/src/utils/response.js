function sendSuccess(res, { status = 200, data, message, pagination } = {}) {
  const body = { success: true, ...(message && { message }), data };
  if (pagination) body.pagination = pagination;
  return res.status(status).json(body);
}
function sendError(res, { status = 400, message = "Request failed", errors } = {}) {
  return res.status(status).json({ success: false, message, ...(errors && { errors }) });
}
module.exports = { sendSuccess, sendError };
