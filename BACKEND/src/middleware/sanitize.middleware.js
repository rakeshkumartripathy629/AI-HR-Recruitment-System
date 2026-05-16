const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== "object") {
    return obj;
  }

  for (const key in obj) {
    if (key.includes("$") || key.includes(".")) {
      delete obj[key];
    } else if (typeof obj[key] === "object") {
      sanitizeObject(obj[key]);
    }
  }

  return obj;
};

const sanitizeMiddleware = (req, res, next) => {
  sanitizeObject(req.body);

  sanitizeObject(req.params);

  sanitizeObject(req.headers);

  next();
};

export default sanitizeMiddleware;
