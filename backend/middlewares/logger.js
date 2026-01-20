const logger = (req, res, next) => {
    console.log(`At [${new Date().toLocaleString()}] Request hit on endpoint: ${req.originalUrl}`)
    next();
}

module.exports = logger;