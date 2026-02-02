import { Request, Response, NextFunction } from 'express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export const validateBody = (dtoClass: any) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const dto = plainToInstance(dtoClass, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
      const messages = errors.map((e) => ({
        field: e.property,
        errors: Object.values(e.constraints || {}),
      }));
      res.status(400).json({ message: 'Validation failed', errors: messages });
      return;
    }

    req.body = dto;
    next();
  };
};
