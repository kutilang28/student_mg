module.exports = async function handler(req, res) {
  const { getServerlessHandler } = await import('../dist/app.setup.js');
  const appHandler = await getServerlessHandler();
  return appHandler(req, res);
};
