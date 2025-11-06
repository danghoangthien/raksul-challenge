import { Router, Request, Response } from 'express';
import { SmartphoneController } from './controller';
import { SmartphoneService } from './service';
import { ModelModel, OSTypeModel, SmartphoneModel } from './model';

export function createSmartphoneRoutes(db: any): Router {
  const router = Router();

  const modelModel = new ModelModel(db);
  const osTypeModel = new OSTypeModel(db);
  const smartphoneModel = new SmartphoneModel(db);

  const smartphoneService = new SmartphoneService(modelModel, osTypeModel, smartphoneModel);

  const smartphoneController = new SmartphoneController(smartphoneService);

  /**
   * POST /api/smartphones
   * Register a new smartphone
   * 
   * Request body (model_id and os_type_id are selected from UI dropdowns):
   * {
   *   "model_id": 1,
   *   "imei": "123456789012345",
   *   "data_memory_gb": 64,
   *   "manufacture_year": 2017,
   *   "os_type_id": 1,
   *   "os_version": "15.0",
   *   "body_color": "Black",
   *   "price": 299.99
   * }
   * 
   * Response (201):
   * {
   *   "success": true,
   *   "data": {
   *     "id": 1,
   *     "manufacturer": "Apple",
   *     "model": "iPhone X",
   *     "imei": "123456789012345",
   *     "data_memory_gb": 64,
   *     "manufacture_year": 2017,
   *     "os_type": "iOS",
   *     "os_version": "15.0",
   *     "body_color": "Black",
   *     "price": 299.99,
   *     "created_at": "2024-01-15T10:30:00Z"
   *   },
   *   "message": "Smartphone registered successfully"
   * }
   */
  router.post('/smartphones', async (req: Request, res: Response) => {
    await smartphoneController.registerSmartphone(req, res);
  });

  return router;
}

