import { validationResult } from 'express-validator';
import ApiResponse from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array()[0].msg;
    return res.status(422).json(new ApiResponse(422, message, { errors: errors.array() }));
  }
  next();
};

export { validate };
