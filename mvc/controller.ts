import { Request, Response } from 'express';
import { SmartphoneInput, SmartphoneResponse, ErrorResponse } from './types';
import { SmartphoneService } from './service';
import { ValidationError, DuplicateError, NotFoundError, DatabaseError } from './errors';

export class SmartphoneController {
  constructor(private smartphoneService: SmartphoneService) {}

  async registerSmartphone(req: Request, res: Response): Promise<void> {
    try {
      const input: SmartphoneInput = req.body;

      if (!input) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Request body is required',
        } as ErrorResponse);
        return;
      }

      const smartphone = await this.smartphoneService.registerSmartphone(input);

      res.status(201).json({
        success: true,
        data: smartphone,
        message: 'Smartphone registered successfully',
      });
    } catch (error: any) {
      if (error instanceof ValidationError) {
        res.status(400).json({
          error: 'Validation Error',
          message: error.message,
        } as ErrorResponse);
        return;
      }

      if (error instanceof DuplicateError) {
        res.status(409).json({
          error: 'Conflict',
          message: error.message,
        } as ErrorResponse);
        return;
      }

      if (error instanceof NotFoundError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message,
        } as ErrorResponse);
        return;
      }

      if (error instanceof DatabaseError) {
        const statusCode = error.code === 'ER_DUP_ENTRY' ? 409 : 400;
        res.status(statusCode).json({
          error: statusCode === 409 ? 'Conflict' : 'Bad Request',
          message: error.message,
        } as ErrorResponse);
        return;
      }

      if (error.code === 'ER_DUP_ENTRY') {
        res.status(409).json({
          error: 'Conflict',
          message: 'A smartphone with this IMEI already exists',
        } as ErrorResponse);
        return;
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Invalid foreign key reference',
        } as ErrorResponse);
        return;
      }

      console.error('Error registering smartphone:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'An error occurred while registering the smartphone',
      } as ErrorResponse);
    }
  }
}

