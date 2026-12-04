const errorMiddleware = (err, req, res, next) => {
    console.log(err);

    const statusCode = res.statusCode ? res.statusCode : 500

    res.status(statusCode).json({
        message: err.message || "something is wrong"
    })
}

module.exports = errorMiddleware