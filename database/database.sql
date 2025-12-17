CREATE DATABASE IF NOT EXISTS parkingdb;

CREATE TABLE IF NOT EXISTS users(
    userId INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ParkingManager', 'Driver') DEFAULT 'Driver',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vehicles (
    vehicleId INT AUTO_INCREMENT PRIMARY KEY,
    plateNumber VARCHAR(20) NOT NULL UNIQUE,
    vehicleType VARCHAR(50) NOT NULL,
    userId INT NOT NULL,
    CONSTRAINT fk_vehicles_users
        FOREIGN KEY (userId)
        REFERENCES users(userId)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE parkingRecord (
    recordId INT AUTO_INCREMENT PRIMARY KEY,

    entryTime DATETIME NOT NULL,
    exitTime DATETIME DEFAULT NULL,

    totalHours DECIMAL(5,2) DEFAULT 0,
    totalAmount DECIMAL(10,2) DEFAULT 0,

    vehicleId INT NOT NULL,
    recordedBy INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_parkingRecord_vehicle
        FOREIGN KEY (vehicleId)
        REFERENCES vehicles(vehicleId)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_parkingRecord_user
        FOREIGN KEY (recordedBy)
        REFERENCES users(userId)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);
