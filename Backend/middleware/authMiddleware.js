const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {
  try {
    // 1. Get token from header
    const token = req.headers["authorization"].split(" ")[1];
    
    // 2. Verify token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).send({ message: "Auth Failed", success: false });
      } else {
        // 3. Add User ID to request (so routes know who this is)
        req.body.userid = decoded.userId; 
        next();
      }
    });
  } catch (error) {
    return res.status(401).send({ message: "Auth Failed", success: false });
  }
};