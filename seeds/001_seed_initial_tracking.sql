INSERT INTO vehicle_locations (
  vehicle_id,
  latitude,
  longitude,
  speed,
  direction,
  ignition,
  battery,
  gps_signal,
  located_at,
  created_at
)
SELECT
  v.id,
  -23.55052,
  -46.633308,
  48,
  190,
  1,
  87,
  1,
  NOW(),
  NOW()
FROM vehicles v
WHERE v.tracker_code = 'IMEI-DEMO-0001';

UPDATE vehicles
SET
  last_latitude = -23.55052,
  last_longitude = -46.633308,
  last_speed = 48,
  last_ignition = 1,
  last_battery = 87,
  last_gps_signal = 1,
  last_location_at = NOW(),
  updated_at = NOW()
WHERE tracker_code = 'IMEI-DEMO-0001';
