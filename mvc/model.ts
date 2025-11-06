import { Manufacturer, Model, OSType, Smartphone, SmartphoneInput } from './types';


interface DatabaseConnection {
  query(sql: string, params?: any[]): Promise<any>;
}

export class ManufacturerModel {
  constructor(private db: DatabaseConnection) {}

  async findById(id: number): Promise<Manufacturer | null> {
    const query = 'SELECT id, name, created_at, updated_at FROM manufacturers WHERE id = ?';
    const result = await this.db.query(query, [id]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findByName(name: string): Promise<Manufacturer | null> {
    const query = 'SELECT id, name, created_at, updated_at FROM manufacturers WHERE name = ?';
    const result = await this.db.query(query, [name]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findAll(): Promise<Manufacturer[]> {
    const query = 'SELECT id, name, created_at, updated_at FROM manufacturers ORDER BY name';
    const result = await this.db.query(query);
    return result || [];
  }
}

export class ModelModel {
  constructor(private db: DatabaseConnection) {}

  async findById(id: number): Promise<Model | null> {
    const query = `
      SELECT id, manufacturer_id, name, release_year, description, created_at, updated_at 
      FROM models 
      WHERE id = ?
    `;
    const result = await this.db.query(query, [id]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findByManufacturerId(manufacturerId: number): Promise<Model[]> {
    const query = `
      SELECT id, manufacturer_id, name, release_year, description, created_at, updated_at 
      FROM models 
      WHERE manufacturer_id = ?
      ORDER BY name
    `;
    const result = await this.db.query(query, [manufacturerId]);
    return result || [];
  }

  async findAll(): Promise<Model[]> {
    const query = `
      SELECT id, manufacturer_id, name, release_year, description, created_at, updated_at 
      FROM models 
      ORDER BY name
    `;
    const result = await this.db.query(query);
    return result || [];
  }
}

export class OSTypeModel {
  constructor(private db: DatabaseConnection) {}

  async findById(id: number): Promise<OSType | null> {
    const query = 'SELECT id, name, platform, created_at FROM os_types WHERE id = ?';
    const result = await this.db.query(query, [id]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findByName(name: string): Promise<OSType | null> {
    const query = 'SELECT id, name, platform, created_at FROM os_types WHERE name = ?';
    const result = await this.db.query(query, [name]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findAll(): Promise<OSType[]> {
    const query = 'SELECT id, name, platform, created_at FROM os_types ORDER BY name';
    const result = await this.db.query(query);
    return result || [];
  }
}

export class SmartphoneModel {
  constructor(private db: DatabaseConnection) {}

  async create(data: {
    model_id: number;
    imei: string;
    data_memory_gb: number;
    manufacture_year: number;
    os_type_id: number;
    os_version: string;
    body_color: string;
    price: number;
  }): Promise<Smartphone> {
    const query = `
      INSERT INTO smartphones 
      (model_id, imei, data_memory_gb, manufacture_year, os_type_id, os_version, body_color, price)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      data.model_id,
      data.imei,
      data.data_memory_gb,
      data.manufacture_year,
      data.os_type_id,
      data.os_version,
      data.body_color,
      data.price,
    ];

    const result = await this.db.query(query, params);

    const created = await this.findById(result.insertId);
    if (!created) {
      throw new Error('Failed to retrieve created smartphone record');
    }
    return created;
  }

  async findById(id: number): Promise<Smartphone | null> {
    const query = `
      SELECT 
        s.id,
        s.model_id,
        s.imei,
        s.data_memory_gb,
        s.manufacture_year,
        s.os_type_id,
        s.os_version,
        s.body_color,
        s.price,
        s.created_at,
        s.updated_at
      FROM smartphones s
      WHERE s.id = ?
    `;
    const result = await this.db.query(query, [id]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findByImei(imei: string): Promise<Smartphone | null> {
    const query = `
      SELECT 
        s.id,
        s.model_id,
        s.imei,
        s.data_memory_gb,
        s.manufacture_year,
        s.os_type_id,
        s.os_version,
        s.body_color,
        s.price,
        s.created_at,
        s.updated_at
      FROM smartphones s
      WHERE s.imei = ?
    `;
    const result = await this.db.query(query, [imei]);
    return result && result.length > 0 ? result[0] : null;
  }

  async findByIdWithDetails(id: number): Promise<any | null> {
    const query = `
      SELECT 
        s.id,
        s.model_id,
        s.imei,
        s.data_memory_gb,
        s.manufacture_year,
        s.os_type_id,
        s.os_version,
        s.body_color,
        s.price,
        s.created_at,
        s.updated_at,
        m.id as model_id,
        m.name as model_name,
        m.manufacturer_id,
        man.name as manufacturer_name,
        ot.id as os_type_id,
        ot.name as os_type_name
      FROM smartphones s
      INNER JOIN models m ON s.model_id = m.id
      INNER JOIN manufacturers man ON m.manufacturer_id = man.id
      INNER JOIN os_types ot ON s.os_type_id = ot.id
      WHERE s.id = ?
    `;
    const result = await this.db.query(query, [id]);
    return result && result.length > 0 ? result[0] : null;
  }
}
