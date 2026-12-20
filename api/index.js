const { getServerlessHandler } = require('../dist/app.setup');

module.exports = async function handler(req, res) {
  const appHandler = await getServerlessHandler();
  return appHandler(req, res);
};
