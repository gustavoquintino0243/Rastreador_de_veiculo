CREATE TABLE IF NOT EXISTS vehicle_locations (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  vehicle_id INT UNSIGNED NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  speed DECIMAL(7, 2) NULL,
  direction INT NULL,
  ignition TINYINT(1) NOT NULL,
  battery INT NULL,
  gps_signal TINYINT(1) NOT NULL,
  located_at DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_vehicle_locations_vehicle_id (vehicle_id),
  KEY idx_vehicle_locations_located_at (located_at),
  CONSTRAINT fk_vehicle_locations_vehicle_id FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
