const logger = (req, res, next) => {
    console.log("LOGGER EXECUTED");
    console.log("URL METHOD", req.method);
    console.log("URL :", req.originalUrl);
    next();
};
console.log("LOGGER MIDDLEWARE LOADED");

export default logger;