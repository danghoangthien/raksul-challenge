## Entity Relationship Diagram

```mermaid
erDiagram
    MANUFACTURER ||--o{ MODEL : "produces"
    MODEL ||--o{ SMARTPHONE : "has"
    OS_TYPE ||--o{ SMARTPHONE : "runs"
    SMARTPHONE {
        int id PK
        int model_id FK
        string imei UK
        int data_memory_gb
        int manufacture_year
        int os_type_id FK
        string os_version
        string body_color
        decimal price
        datetime created_at
        datetime updated_at
    }
    
    MANUFACTURER {
        int id PK
        string name UK
        datetime created_at
    }
    
    MODEL {
        int id PK
        int manufacturer_id FK
        string name UK
        int release_year
        text description
        datetime created_at
        datetime updated_at
    }
    
    OS_TYPE {
        int id PK
        string name UK
        string platform
        datetime created_at
    }
```

### Manufacturers Table:
```
id | name
---|--------
1  | Apple
2  | Samsung
3  | Google
4  | OnePlus
```

### Models Table:
```
id | manufacturer_id | name       | release_year | description
---|-----------------|------------|--------------|------------
1  | 1              | iPhone X   | 2017         | Apple iPhone X
2  | 1              | iPhone 12  | 2020         | Apple iPhone 12
3  | 2              | Galaxy S21 | 2021         | Samsung Galaxy S21
```

### OS Types Table:
```
id | name    | platform
---|---------|----------
1  | iOS     | Apple
2  | Android | Google
```

### Smartphones Table:
```
id | model_id | imei              | data_memory_gb | manufacture_year | os_type_id | os_version | body_color | price  |
---|----------|-------------------|----------------|------------------|------------|------------|------------|--------|
1  | 1        | 123456789012345   | 64             | 2017             | 1          | 15.0       | Black      | 299.99 |
2  | 2        | 123456789012346   | 128            | 2020             | 1          | 16.0       | White      | 499.99 |
3  | 3        | 123456789012347   | 256            | 2021             | 2          | 12         | Silver     | 449.99 |
```

## SQL CREATE Statements

```sql
CREATE TABLE manufacturers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE models (
    id INT PRIMARY KEY AUTO_INCREMENT,
    manufacturer_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    release_year INT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (manufacturer_id) REFERENCES manufacturers(id) ON DELETE RESTRICT,
    UNIQUE KEY uk_manufacturer_model (manufacturer_id, name),
    INDEX idx_manufacturer_id (manufacturer_id),
    INDEX idx_name (name)
);

CREATE TABLE os_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    platform VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE smartphones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    model_id INT NOT NULL,
    imei VARCHAR(15) NOT NULL UNIQUE,
    data_memory_gb INT NOT NULL,
    manufacture_year INT NOT NULL,
    os_type_id INT NOT NULL,
    os_version VARCHAR(50) NOT NULL,
    body_color VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (model_id) REFERENCES models(id) ON DELETE RESTRICT,
    FOREIGN KEY (os_type_id) REFERENCES os_types(id) ON DELETE RESTRICT,
    INDEX idx_model_id (model_id),
    INDEX idx_os_type_id (os_type_id),
    INDEX idx_price (price),
    INDEX idx_imei (imei)
);
```
