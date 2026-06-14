CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE entities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'active',
    risk_level FLOAT DEFAULT 0.0,
    capacity INT DEFAULT 0,
    availability FLOAT DEFAULT 1.0,
    coordinates GEOMETRY(POINT, 4326),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE crisis_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(50) NOT NULL,
    location GEOMETRY(POINT, 4326),
    severity FLOAT NOT NULL,
    description TEXT,
    affected_population INT DEFAULT 0,
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    status VARCHAR(50) DEFAULT 'active'
);

CREATE TABLE resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    location_id UUID REFERENCES entities(id),
    availability FLOAT DEFAULT 1.0,
    capacity INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);