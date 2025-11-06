import { SmartphoneInput, SmartphoneResponse } from './types';
import { ModelModel, OSTypeModel, SmartphoneModel } from './model';
import { ValidationError, DuplicateError, NotFoundError, DatabaseError } from './errors';

export class SmartphoneService {
  constructor(
    private modelModel: ModelModel,
    private osTypeModel: OSTypeModel,
    private smartphoneModel: SmartphoneModel
  ) {}

  validateInput(data: SmartphoneInput): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!data.model_id || data.model_id <= 0) {
      errors.push('Model ID is required and must be a positive number');
    }

    if (!data.imei || data.imei.trim().length === 0) {
      errors.push('IMEI is required');
    } else {
      const imeiRegex = /^\d{14,15}$/;
      if (!imeiRegex.test(data.imei.trim())) {
        errors.push('IMEI must be 14-15 digits');
      }
    }

    if (!data.data_memory_gb || data.data_memory_gb <= 0) {
      errors.push('Data memory must be a positive number');
    }

    if (!data.manufacture_year) {
      errors.push('Manufacture year is required');
    } else {
      const currentYear = new Date().getFullYear();
      if (data.manufacture_year < 2000 || data.manufacture_year > currentYear) {
        errors.push(`Manufacture year must be between 2000 and ${currentYear}`);
      }
    }

    if (!data.os_type_id || data.os_type_id <= 0) {
      errors.push('OS Type ID is required and must be a positive number');
    }

    if (!data.os_version || data.os_version.trim().length === 0) {
      errors.push('OS version is required');
    }

    if (!data.body_color || data.body_color.trim().length === 0) {
      errors.push('Body color is required');
    }

    if (!data.price || data.price <= 0) {
      errors.push('Price must be a positive number');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  async registerSmartphone(input: SmartphoneInput): Promise<SmartphoneResponse> {
    const validation = this.validateInput(input);
    if (!validation.valid) {
      throw new ValidationError(`Validation failed: ${validation.errors.join(', ')}`, validation.errors);
    }

    const existingSmartphone = await this.smartphoneModel.findByImei(input.imei.trim());
    if (existingSmartphone) {
      throw new DuplicateError(`IMEI ${input.imei.trim()} already exists`, 'imei');
    }

    const model = await this.modelModel.findById(input.model_id);
    if (!model) {
      throw new NotFoundError(`Model with ID ${input.model_id} does not exist`, 'model', input.model_id);
    }

    const osType = await this.osTypeModel.findById(input.os_type_id);
    if (!osType) {
      throw new NotFoundError(`OS Type with ID ${input.os_type_id} does not exist`, 'os_type', input.os_type_id);
    }

    let smartphone;
    try {
      smartphone = await this.smartphoneModel.create({
        model_id: input.model_id,
        imei: input.imei.trim(),
        data_memory_gb: input.data_memory_gb,
        manufacture_year: input.manufacture_year,
        os_type_id: input.os_type_id,
        os_version: input.os_version.trim(),
        body_color: input.body_color.trim(),
        price: input.price,
      });
    } catch (error: any) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new DuplicateError(`IMEI ${input.imei.trim()} already exists`, 'imei');
      }
      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        throw new NotFoundError('Invalid foreign key reference', 'foreign_key');
      }
      throw new DatabaseError(error.message || 'Database error occurred', error.code);
    }

    const details = await this.smartphoneModel.findByIdWithDetails(smartphone.id);
    if (!details) {
      throw new NotFoundError('Failed to retrieve created smartphone details', 'smartphone', smartphone.id);
    }

    return {
      id: smartphone.id,
      manufacturer: details.manufacturer_name,
      model: details.model_name,
      imei: smartphone.imei,
      data_memory_gb: smartphone.data_memory_gb,
      manufacture_year: smartphone.manufacture_year,
      os_type: details.os_type_name,
      os_version: smartphone.os_version,
      body_color: smartphone.body_color,
      price: smartphone.price,
      created_at: smartphone.created_at || new Date(),
    };
  }
}

