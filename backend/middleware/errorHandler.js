function errorHandler(err, req, res, next) {
  console.log(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'invalid json' });
  }

  res.status(err.status || 500).json({
    message: err.message || 'something went wrong',
  });
}

module.exports = errorHandler;
