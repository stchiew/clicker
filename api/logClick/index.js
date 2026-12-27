module.exports = async function (context, req) {
  const ip =
    req.headers["x-forwarded-for"] || req.headers["x-client-ip"] || "unknown";

  const button = req.body?.button || "unknown";
  const timestamp = req.body?.timestamp || new Date().toISOString();

  context.log(
    `Button clicked by IP: ${ip}, button: ${button}, time: ${timestamp}`,
  );

  context.res = {
    status: 200,
    body: { message: "Click logged" },
  };
};
