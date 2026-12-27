module.exports = async function (context, req) {
  const { ip, button, timestamp } = req.body;

  context.log(
    `Button clicked by IP: ${ip}, button: ${button}, time: ${timestamp}`,
  );

  context.res = {
    status: 200,
    body: { message: "Click logged" },
  };
};
