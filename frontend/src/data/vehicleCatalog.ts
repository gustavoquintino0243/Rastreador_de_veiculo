export type VehicleCatalogType = 'CARRO' | 'MOTO' | 'CAMINHAO' | 'VAN' | 'ONIBUS' | 'OUTRO';

export interface VehicleModelData {
  name: string;
  type: VehicleCatalogType;
  versions: string[];
}

export interface VehicleBrandData {
  types: VehicleCatalogType[];
  models: VehicleModelData[];
}

export const vehicleCatalog: Record<string, VehicleBrandData> = {
  // ─── CARROS ──────────────────────────────────────────────────────────────
  Chevrolet: {
    types: ['CARRO'],
    models: [
      { name: 'Onix', type: 'CARRO', versions: ['1.0 MT Joy', '1.0 Turbo MT LT', '1.0 Turbo MT LTZ', '1.0 Turbo AT Premier'] },
      { name: 'Onix Plus', type: 'CARRO', versions: ['1.0 Turbo MT LT', '1.0 Turbo MT LTZ', '1.0 Turbo AT Premier'] },
      { name: 'Tracker', type: 'CARRO', versions: ['1.0 Turbo MT LT', '1.0 Turbo AT LTZ', '1.0 Turbo AT Premier'] },
      { name: 'Montana', type: 'CARRO', versions: ['1.2 Turbo MT', '1.2 Turbo AT', '1.2 Turbo AT RS'] },
      { name: 'Equinox', type: 'CARRO', versions: ['1.5 Turbo AT LTZ', '1.5 Turbo AT Premier'] },
      { name: 'S10', type: 'CARRO', versions: ['2.5 MT Flex LS', '2.8 MT Diesel LT', '2.8 AT Diesel LTZ', '2.8 AT Diesel High Country'] },
      { name: 'Spin', type: 'CARRO', versions: ['1.8 MT LT', '1.8 AT LTZ', '1.8 AT Activ'] },
      { name: 'Cruze', type: 'CARRO', versions: ['1.4 Turbo MT LT', '1.4 Turbo AT LTZ', '1.4 Turbo AT Premier', '1.4 Turbo AT Sport'] },
    ],
  },
  Volkswagen: {
    types: ['CARRO', 'VAN', 'CAMINHAO'],
    models: [
      { name: 'Gol', type: 'CARRO', versions: ['1.0 MT City', '1.6 MT Trendline', '1.6 MT Highline'] },
      { name: 'Polo', type: 'CARRO', versions: ['1.0 MT', '1.0 Turbo MT', '1.0 Turbo AT', '1.0 Turbo AT GTS', '2.0 TSI AT GTI'] },
      { name: 'Virtus', type: 'CARRO', versions: ['1.0 MT', '1.0 Turbo MT Comfortline', '1.0 Turbo AT Highline', '1.0 Turbo AT GTS', '2.0 TSI AT GTS'] },
      { name: 'T-Cross', type: 'CARRO', versions: ['1.0 TSI MT', '1.0 TSI AT Comfortline', '1.0 TSI AT Highline', '1.4 TSI AT GTS'] },
      { name: 'Taos', type: 'CARRO', versions: ['1.4 TSI AT Comfortline', '1.4 TSI AT Highline', '1.4 TSI AT GTS'] },
      { name: 'Tiguan', type: 'CARRO', versions: ['1.4 TSI AT Comfortline', '2.0 TSI AT Allspace Comfortline', '2.0 TSI AT Allspace Highline', '2.0 TSI AT R-Line'] },
      { name: 'Saveiro', type: 'CARRO', versions: ['1.6 MT CS Trendline', '1.6 MT CD Trendline', '1.6 MT CD Highline'] },
      { name: 'Up', type: 'CARRO', versions: ['1.0 MT Move', '1.0 TSI MT High', '1.0 TSI AT High X'] },
      { name: 'Fox', type: 'CARRO', versions: ['1.0 MT', '1.6 MT', '1.6 MT Pepper'] },
      { name: 'Crafter', type: 'VAN', versions: ['Crafter 35 Furgao', 'Crafter 50 Furgao', 'Crafter Van Executivo'] },
      { name: 'Constellation', type: 'CAMINHAO', versions: ['Constellation 17.280 MT', 'Constellation 26.420 AT'] },
      { name: 'Meteor', type: 'CAMINHAO', versions: ['Meteor 29.520 AT', 'Meteor 33.520 AT'] },
      { name: 'Delivery', type: 'CAMINHAO', versions: ['Delivery 5.160 Carroceria', 'Delivery 6.160 Carroceria'] },
    ],
  },
  Fiat: {
    types: ['CARRO', 'VAN'],
    models: [
      { name: 'Argo', type: 'CARRO', versions: ['1.0 MT Drive', '1.3 MT Drive', '1.3 MT Trekking', '1.8 MT Sporting'] },
      { name: 'Cronos', type: 'CARRO', versions: ['1.3 MT Drive', '1.3 AT Drive', '1.8 AT Precision'] },
      { name: 'Mobi', type: 'CARRO', versions: ['1.0 MT Easy', '1.0 MT Like', '1.0 MT Trekking'] },
      { name: 'Uno', type: 'CARRO', versions: ['1.0 MT Attractive', '1.4 MT Way', '1.4 MT Sporting'] },
      { name: 'Palio', type: 'CARRO', versions: ['1.0 MT Attractive', '1.4 MT Attractive', '1.6 MT Sporting'] },
      { name: 'Toro', type: 'CARRO', versions: ['1.8 AT Freedom', '1.3 Turbo AT Freedom', '1.3 Turbo AT Endurance', '2.0 Diesel AT Volcano', '2.0 Diesel AT Ultra'] },
      { name: 'Strada', type: 'CARRO', versions: ['1.3 MT Endurance CS', '1.3 MT Endurance CD', '1.3 Turbo AT Volcano CD', '1.3 Turbo AT Ultra CD'] },
      { name: 'Pulse', type: 'CARRO', versions: ['1.3 MT Drive', '1.0 Turbo AT Audace', '1.0 Turbo AT Impetus'] },
      { name: 'Fastback', type: 'CARRO', versions: ['1.0 Turbo AT Audace', '1.0 Turbo AT Impetus', '1.3 Turbo AT Abarth'] },
      { name: 'Doblo', type: 'CARRO', versions: ['1.4 MT Attractive', '1.8 MT Adventure', '2.0 Diesel MT Cargo'] },
      { name: '500', type: 'CARRO', versions: ['1.4 AT Cult', '1.4 AT Sport', '1.4 AT Abarth'] },
      { name: 'Bravo', type: 'CARRO', versions: ['1.4 MT Essence', '1.8 AT Absolute', '1.4 Turbo AT Sporting'] },
      { name: 'Ducato', type: 'VAN', versions: ['Ducato Cargo Teto Baixo', 'Ducato Cargo Teto Alto', 'Ducato Minibus 16L', 'Ducato Minibus 20L', 'Ducato Ambulancia'] },
    ],
  },
  Ford: {
    types: ['CARRO', 'VAN'],
    models: [
      { name: 'Ka', type: 'CARRO', versions: ['1.0 MT SE', '1.5 MT SEL', '1.5 MT Titanium'] },
      { name: 'Ka Sedan', type: 'CARRO', versions: ['1.0 MT SE', '1.5 MT SEL', '1.5 MT Titanium'] },
      { name: 'EcoSport', type: 'CARRO', versions: ['1.5 MT SE', '1.5 AT SE', '2.0 AT Titanium', '2.0 AT Storm'] },
      { name: 'Territory', type: 'CARRO', versions: ['1.5 EcoBoost AT SEL', '1.5 EcoBoost AT Titanium'] },
      { name: 'Ranger', type: 'CARRO', versions: ['2.2 MT XL', '2.2 AT XLS', '3.2 AT XLT', '3.2 AT Limited', '3.0 V6 AT Raptor'] },
      { name: 'Mustang', type: 'CARRO', versions: ['2.3 EcoBoost MT', '2.3 EcoBoost AT', '5.0 V8 MT GT', '5.0 V8 AT GT'] },
      { name: 'Bronco Sport', type: 'CARRO', versions: ['1.5 Turbo AT Big Bend', '2.0 Turbo AT Badlands'] },
      { name: 'Transit', type: 'VAN', versions: ['Transit Custom Furgao L1H1', 'Transit Custom Furgao L2H2', 'Transit Van L3H2', 'Transit Minibus', 'Transit Kombi'] },
    ],
  },
  Toyota: {
    types: ['CARRO'],
    models: [
      { name: 'Corolla', type: 'CARRO', versions: ['2.0 AT GLi', '2.0 AT XEi', '2.0 AT Altis', '1.8 Hybrid AT Altis Premium', '2.0 GR Sport AT'] },
      { name: 'Corolla Cross', type: 'CARRO', versions: ['2.0 AT XRE', '2.0 AT XRX', '1.8 Hybrid AT XRE', '1.8 Hybrid AT XRX'] },
      { name: 'Hilux', type: 'CARRO', versions: ['2.8 Diesel MT SR', '2.8 Diesel AT SR', '2.8 Diesel AT SRX', '2.8 Diesel AT SRV', '2.8 Diesel AT GR Sport'] },
      { name: 'Hilux SW4', type: 'CARRO', versions: ['2.8 Diesel AT SR 5L', '2.8 Diesel AT SRX 7L', '2.8 Diesel AT Diamond 7L'] },
      { name: 'Yaris', type: 'CARRO', versions: ['1.3 MT XL Hatch', '1.5 MT XL Hatch', '1.5 AT XLS Sedan', '1.5 AT XLS Hatch'] },
      { name: 'RAV4', type: 'CARRO', versions: ['2.5 Hybrid AT', '2.5 Hybrid AT Adventure', '2.5 Hybrid AT GR Sport'] },
      { name: 'Land Cruiser', type: 'CARRO', versions: ['4.5 V8 Diesel AT GX', '4.5 V8 Diesel AT GX-R', '4.5 V8 Diesel AT ZX'] },
      { name: 'Land Cruiser Prado', type: 'CARRO', versions: ['2.8 Diesel AT TX', '2.8 Diesel AT TXL'] },
    ],
  },
  Honda: {
    types: ['CARRO', 'MOTO'],
    models: [
      { name: 'Civic', type: 'CARRO', versions: ['2.0 AT LX', '1.5 Turbo AT EX', '1.5 Turbo AT Touring', '2.0 Type R MT'] },
      { name: 'HR-V', type: 'CARRO', versions: ['1.5 MT LX', '1.5 MT EX', '1.5 Turbo AT Touring'] },
      { name: 'CR-V', type: 'CARRO', versions: ['1.5 Turbo AT EX', '1.5 Turbo AT Touring', '2.0 Hybrid AT Touring'] },
      { name: 'City', type: 'CARRO', versions: ['1.5 MT LX Sedan', '1.5 AT EX Sedan', '1.5 AT EX Hatch', '1.0 Turbo AT Touring Hatch'] },
      { name: 'WR-V', type: 'CARRO', versions: ['1.5 MT LX', '1.5 MT EX', '1.5 AT Touring'] },
      { name: 'ZR-V', type: 'CARRO', versions: ['1.5 Turbo AT EX', '1.5 Turbo AT Touring'] },
      { name: 'Accord', type: 'CARRO', versions: ['2.0 Hybrid AT Sport', '2.0 Hybrid AT Touring'] },
      // Motos
      { name: 'CG 160', type: 'MOTO', versions: ['CG 160 Start', 'CG 160 Fan', 'CG 160 Titan', 'CG 160 Cargo'] },
      { name: 'Biz 125', type: 'MOTO', versions: ['Biz 125 ES', 'Biz 125 EX'] },
      { name: 'Pop 110i', type: 'MOTO', versions: ['Pop 110i'] },
      { name: 'PCX 160', type: 'MOTO', versions: ['PCX 160', 'PCX 160 Sport', 'PCX 160 DLX'] },
      { name: 'ADV 160', type: 'MOTO', versions: ['ADV 160'] },
      { name: 'XRE 190', type: 'MOTO', versions: ['XRE 190', 'XRE 190 Adventure'] },
      { name: 'XRE 300', type: 'MOTO', versions: ['XRE 300 ABS', 'XRE 300 Rally Raid ABS'] },
      { name: 'CB 300F', type: 'MOTO', versions: ['CB 300F ABS'] },
      { name: 'CB 300R', type: 'MOTO', versions: ['CB 300R ABS'] },
      { name: 'CB 500F', type: 'MOTO', versions: ['CB 500F ABS', 'CB 500F Smart Key ABS'] },
      { name: 'CB 500X', type: 'MOTO', versions: ['CB 500X ABS', 'CB 500X Smart Key ABS'] },
      { name: 'CBR 500R', type: 'MOTO', versions: ['CBR 500R ABS', 'CBR 500R Smart Key ABS'] },
      { name: 'CB 650R', type: 'MOTO', versions: ['CB 650R ABS', 'CB 650R E-Clutch ABS'] },
      { name: 'CBR 650R', type: 'MOTO', versions: ['CBR 650R ABS'] },
      { name: 'Africa Twin', type: 'MOTO', versions: ['CRF 1100L MT ABS', 'CRF 1100L DCT ABS', 'CRF 1100L Adventure DCT ABS'] },
      { name: 'NC 750X', type: 'MOTO', versions: ['NC 750X ABS', 'NC 750X DCT ABS'] },
      { name: 'X-ADV 750', type: 'MOTO', versions: ['X-ADV 750 ABS'] },
    ],
  },
  Hyundai: {
    types: ['CARRO'],
    models: [
      { name: 'HB20', type: 'CARRO', versions: ['1.0 MT Sense', '1.0 Turbo MT Evolution', '1.0 Turbo AT Vision', '1.0 Turbo AT Platinum'] },
      { name: 'HB20S', type: 'CARRO', versions: ['1.0 MT Sense', '1.0 Turbo MT Evolution', '1.0 Turbo AT Vision', '1.0 Turbo AT Platinum'] },
      { name: 'Creta', type: 'CARRO', versions: ['1.0 Turbo MT Action', '1.0 Turbo AT Evolution', '2.0 AT Platinum', '1.0 Turbo AT Ultimate', '2.0 AT Limited N Line'] },
      { name: 'Tucson', type: 'CARRO', versions: ['1.6 Turbo AT GL', '1.6 Turbo AT GLS', '1.6 MHEV AT GLS', '1.6 Turbo AT N Line'] },
      { name: 'Santa Fe', type: 'CARRO', versions: ['3.5 V6 AT GLS', '2.5 Turbo AT N Line', '1.6 PHEV AT N Line'] },
      { name: 'Elantra', type: 'CARRO', versions: ['2.0 AT GLS', '1.6 Turbo AT Sport', '2.0 AT N Line'] },
      { name: 'i30', type: 'CARRO', versions: ['1.4 Turbo AT', 'N 2.0 Turbo MT', 'N 2.0 Turbo AT'] },
    ],
  },
  Renault: {
    types: ['CARRO', 'VAN'],
    models: [
      { name: 'Kwid', type: 'CARRO', versions: ['1.0 MT Zen', '1.0 MT Intense', '1.0 AT Intense'] },
      { name: 'Sandero', type: 'CARRO', versions: ['1.0 MT Life', '1.0 MT Zen', '1.6 MT Dynamique', '1.6 MT RS'] },
      { name: 'Logan', type: 'CARRO', versions: ['1.0 MT Life', '1.0 MT Zen', '1.6 MT Dynamique'] },
      { name: 'Duster', type: 'CARRO', versions: ['1.6 MT Expression', '1.6 MT Zen', '2.0 AT Iconic', '2.0 AT Iconic 4x4', '1.3 Turbo AT Intense'] },
      { name: 'Captur', type: 'CARRO', versions: ['1.3 Turbo MT Zen', '1.3 Turbo AT Intense', '1.3 Turbo AT Iconic'] },
      { name: 'Oroch', type: 'CARRO', versions: ['1.6 MT Expression', '2.0 AT Outsider', '2.0 AT Outsider Plus'] },
      { name: 'Kardian', type: 'CARRO', versions: ['1.0 Turbo MT', '1.0 Turbo AT', '1.0 Turbo AT RS'] },
      { name: 'Master', type: 'VAN', versions: ['Master Furgao L2H2', 'Master Furgao L3H2', 'Master Minibus', 'Master Ambulancia'] },
    ],
  },
  Nissan: {
    types: ['CARRO'],
    models: [
      { name: 'Kicks', type: 'CARRO', versions: ['1.6 MT S', '1.6 AT SV', '1.6 AT SL', '1.6 AT Exclusive'] },
      { name: 'Versa', type: 'CARRO', versions: ['1.6 MT S', '1.6 AT SV', '1.6 AT SL', 'e-Power AT Sense', 'e-Power AT Exclusive'] },
      { name: 'Sentra', type: 'CARRO', versions: ['2.0 AT S', '2.0 AT SV', '2.0 AT SL'] },
      { name: 'Frontier', type: 'CARRO', versions: ['2.3 Diesel MT S', '2.3 Diesel AT SV', '2.3 Diesel AT SE', '2.3 Diesel AT LE', '2.3 Diesel AT Pro-4X'] },
      { name: 'X-Trail', type: 'CARRO', versions: ['2.5 AT S', '2.5 AT SV', '2.5 AT SL'] },
    ],
  },
  Jeep: {
    types: ['CARRO'],
    models: [
      { name: 'Renegade', type: 'CARRO', versions: ['1.3 Turbo AT Sport', '1.3 Turbo AT Longitude', '1.3 Turbo AT Limited', '4xe Longitude PHEV', '4xe S PHEV'] },
      { name: 'Compass', type: 'CARRO', versions: ['1.3 Turbo AT Sport', '1.3 Turbo AT Longitude', '1.3 Turbo AT Limited', '1.3 Turbo AT Trailhawk', 'S 1.3 Turbo AT', '4xe PHEV Longitude', '4xe PHEV Trailhawk'] },
      { name: 'Commander', type: 'CARRO', versions: ['1.3 Turbo AT Sport', '1.3 Turbo AT Longitude', '1.3 Turbo AT Limited', '1.3 Turbo AT Overland'] },
      { name: 'Wrangler', type: 'CARRO', versions: ['2.0 Turbo AT Rubicon', '3.6 V6 AT Sahara', '3.6 V6 MT Sport'] },
      { name: 'Grand Cherokee', type: 'CARRO', versions: ['3.6 V6 AT Laredo', '3.6 V6 AT Overland', '6.4 V8 AT SRT', '4xe Summit PHEV'] },
    ],
  },
  Peugeot: {
    types: ['CARRO'],
    models: [
      { name: '208', type: 'CARRO', versions: ['1.0 MT Like', '1.0 MT Active', '1.2 PureTech MT Active', '1.2 PureTech AT Allure', '1.2 PureTech AT Griffe', '1.6 AT Griffe'] },
      { name: '2008', type: 'CARRO', versions: ['1.6 AT Griffe', '1.2 PureTech AT Active', '1.2 PureTech AT Allure', '1.2 PureTech AT Griffe'] },
      { name: '207', type: 'CARRO', versions: ['1.4 MT XR', '1.4 MT XR Sport', '1.6 MT XRS', '1.6 AT XRS', '1.6 MT SW'] },
      { name: '307', type: 'CARRO', versions: ['1.6 MT Presence', '1.6 AT Presence', '2.0 AT Feline', '2.0 AT Rallye', '1.6 MT Sedan Presence', '2.0 AT Sedan Feline'] },
      { name: '308', type: 'CARRO', versions: ['1.6 THP AT Feline', '1.2 PureTech AT Allure', '1.2 PureTech AT GT'] },
      { name: '3008', type: 'CARRO', versions: ['1.6 AT Griffe', '1.2 PureTech AT Allure', '1.6 THP AT GT'] },
      { name: '408', type: 'CARRO', versions: ['1.6 THP AT Allure', '1.6 THP AT GT'] },
      { name: '5008', type: 'CARRO', versions: ['1.6 THP AT Griffe 5L', '1.6 THP AT Griffe 7L'] },
      { name: 'Landtrek', type: 'CARRO', versions: ['1.9 Diesel MT Active', '1.9 Diesel AT Allure'] },
    ],
  },
  'Citroën': {
    types: ['CARRO'],
    models: [
      { name: 'C3', type: 'CARRO', versions: ['1.0 MT Live', '1.0 MT Feel', '1.0 Turbo AT C3 Shine'] },
      { name: 'C4', type: 'CARRO', versions: ['1.6 AT Feel', '1.6 AT Shine'] },
      { name: 'C4 Cactus', type: 'CARRO', versions: ['1.6 AT Feel', '1.6 AT Shine', '1.6 AT Rip Curl'] },
      { name: 'Aircross', type: 'CARRO', versions: ['1.6 MT Live', '1.6 AT Feel', '1.6 AT Shine'] },
    ],
  },
  Kia: {
    types: ['CARRO'],
    models: [
      { name: 'Sportage', type: 'CARRO', versions: ['2.0 AT LX', '2.0 AT EX', '2.0 AT SX', '1.6 T-GDI AT EX Hybrid'] },
      { name: 'Sorento', type: 'CARRO', versions: ['3.5 V6 AT EX', '2.2 Diesel AT EX', '1.6 PHEV AT EX'] },
      { name: 'Cerato', type: 'CARRO', versions: ['2.0 AT LX', '2.0 AT EX', '1.6 T-GDI AT SX'] },
      { name: 'Stinger', type: 'CARRO', versions: ['3.3 V6 T-GDI AT GT'] },
      { name: 'Carnival', type: 'CARRO', versions: ['3.5 V6 AT LX', '3.5 V6 AT EX', '1.6 PHEV AT EX'] },
    ],
  },
  Mitsubishi: {
    types: ['CARRO'],
    models: [
      { name: 'L200', type: 'CARRO', versions: ['2.4 Diesel MT Sport', '2.4 Diesel AT Sport', '2.4 Diesel AT HPE', '2.4 Diesel AT Triton HPE-S'] },
      { name: 'Pajero Sport', type: 'CARRO', versions: ['2.4 Diesel AT HPE', '2.4 Diesel AT HPE-S'] },
      { name: 'Eclipse Cross', type: 'CARRO', versions: ['1.5 Turbo AT HPE', '1.5 Turbo AT HPE-S', 'PHEV AT HPE-S'] },
      { name: 'Outlander', type: 'CARRO', versions: ['3.0 V6 AT HPE', 'PHEV AT HPE'] },
      { name: 'ASX', type: 'CARRO', versions: ['2.0 AT HPE', '2.0 AT HPE-S'] },
    ],
  },
  BMW: {
    types: ['CARRO', 'MOTO'],
    models: [
      { name: 'Série 1', type: 'CARRO', versions: ['118i MT', '118i AT', 'M135i AT xDrive'] },
      { name: 'Série 3', type: 'CARRO', versions: ['320i AT', '330i AT', 'M340i AT', '330e AT PHEV'] },
      { name: 'Série 5', type: 'CARRO', versions: ['530i AT', '540i AT', '520d AT', 'M550i AT'] },
      { name: 'X1', type: 'CARRO', versions: ['25e AT xDrive', 'sDrive 18i AT', 'xDrive 20i AT', 'M35i AT xDrive'] },
      { name: 'X3', type: 'CARRO', versions: ['xDrive 20i AT', 'xDrive 30e AT PHEV', 'M40i AT'] },
      { name: 'X5', type: 'CARRO', versions: ['xDrive 30d AT', 'xDrive 50e AT PHEV', 'M60i AT'] },
      // Motos
      { name: 'G 310 R', type: 'MOTO', versions: ['G 310 R ABS'] },
      { name: 'G 310 GS', type: 'MOTO', versions: ['G 310 GS ABS'] },
      { name: 'F 750 GS', type: 'MOTO', versions: ['F 750 GS ABS', 'F 750 GS Premium ABS'] },
      { name: 'F 850 GS', type: 'MOTO', versions: ['F 850 GS ABS', 'F 850 GS Adventure ABS', 'F 850 GS Pro ABS'] },
      { name: 'R 1250 GS', type: 'MOTO', versions: ['R 1250 GS ABS', 'R 1250 GS Adventure ABS', 'R 1250 GS Trophy ABS'] },
      { name: 'R nineT', type: 'MOTO', versions: ['R nineT ABS', 'R nineT Scrambler ABS', 'R nineT Urban G/S ABS'] },
      { name: 'S 1000 RR', type: 'MOTO', versions: ['S 1000 RR ABS', 'S 1000 RR M Sport ABS'] },
      { name: 'S 1000 R', type: 'MOTO', versions: ['S 1000 R ABS', 'S 1000 R M Sport ABS'] },
    ],
  },
  'Mercedes-Benz': {
    types: ['CARRO', 'VAN', 'CAMINHAO', 'ONIBUS'],
    models: [
      { name: 'Classe A', type: 'CARRO', versions: ['A 200 AT', 'A 250 AT', 'AMG A 35 AT', 'AMG A 45 S AT'] },
      { name: 'Classe C', type: 'CARRO', versions: ['C 180 AT', 'C 200 AT', 'C 300 AT', 'AMG C 43 AT', 'AMG C 63 AT'] },
      { name: 'Classe E', type: 'CARRO', versions: ['E 200 AT', 'E 300 AT', 'AMG E 53 AT'] },
      { name: 'GLA', type: 'CARRO', versions: ['GLA 200 AT', 'GLA 250 AT', 'AMG GLA 35 AT', 'AMG GLA 45 S AT'] },
      { name: 'GLB', type: 'CARRO', versions: ['GLB 200 AT', 'GLB 250 AT', 'AMG GLB 35 AT'] },
      { name: 'GLC', type: 'CARRO', versions: ['GLC 200 AT', 'GLC 300 AT 4MATIC', 'AMG GLC 43 AT', 'AMG GLC 63 S AT'] },
      { name: 'GLE', type: 'CARRO', versions: ['GLE 450 AT 4MATIC', 'GLE 580 AT 4MATIC', 'AMG GLE 53 AT'] },
      { name: 'Sprinter', type: 'VAN', versions: ['313 CDI Furgao Curto', '415 CDI Furgao Longo', '515 CDI Furgao Longo Teto Alto', 'Sprinter Combi 16L', 'Sprinter Ambulancia'] },
      { name: 'Vito', type: 'VAN', versions: ['116 CDI Combi', '119 CDI Tourer'] },
      { name: 'Accelo', type: 'CAMINHAO', versions: ['Accelo 915 Carroceria', 'Accelo 1016 Carroceria', 'Accelo 1316 Carroceria'] },
      { name: 'Atego', type: 'CAMINHAO', versions: ['Atego 1419 MT', 'Atego 1719 MT', 'Atego 2426 MT'] },
      { name: 'Axor', type: 'CAMINHAO', versions: ['Axor 2036 AT 4x2', 'Axor 2540 AT 6x4', 'Axor 4144 AT 8x4'] },
      { name: 'Actros', type: 'CAMINHAO', versions: ['Actros 2645 AT 6x4', 'Actros 2651 AT 6x4', 'Actros 4844 AT 8x4'] },
      { name: 'OF 1721', type: 'ONIBUS', versions: ['OF 1721 BLC Euro V', 'OF 1721 Euro VI'] },
      { name: 'O 500', type: 'ONIBUS', versions: ['O 500 RS 2040', 'O 500 RSD 2040', 'O 500 U 1725'] },
    ],
  },
  Audi: {
    types: ['CARRO'],
    models: [
      { name: 'A3', type: 'CARRO', versions: ['1.4 TFSI AT Sedan', '2.0 TFSI AT Sedan', '1.4 TFSI AT Sportback', 'RS3 2.5 TFSI AT'] },
      { name: 'A4', type: 'CARRO', versions: ['2.0 TFSI AT', '2.0 TFSI AT S-Line', 'S4 3.0 TFSI AT'] },
      { name: 'Q3', type: 'CARRO', versions: ['1.4 TFSI AT', '1.4 TFSI AT Sportback', '2.0 TFSI AT S-Line', 'RSQ3 2.5 TFSI AT'] },
      { name: 'Q5', type: 'CARRO', versions: ['2.0 TFSI AT', '2.0 TFSI AT S-Line', '3.0 TFSI AT SQ5'] },
      { name: 'Q7', type: 'CARRO', versions: ['3.0 TFSI AT', '3.0 TDI AT'] },
      { name: 'TT', type: 'CARRO', versions: ['2.0 TFSI AT Coupe', '2.0 TFSI AT Roadster', 'RS 2.5 TFSI AT Coupe'] },
    ],
  },
  Chery: {
    types: ['CARRO'],
    models: [
      { name: 'Tiggo 5X', type: 'CARRO', versions: ['1.5 Turbo MT', '1.5 Turbo AT', '1.5 Turbo AT Pro'] },
      { name: 'Tiggo 7 Pro', type: 'CARRO', versions: ['1.5 Turbo AT', '1.5 Turbo AT Max'] },
      { name: 'Tiggo 8 Pro', type: 'CARRO', versions: ['1.6 Turbo AT', '1.6 TGDI AT Max'] },
    ],
  },
  BYD: {
    types: ['CARRO'],
    models: [
      { name: 'Dolphin', type: 'CARRO', versions: ['Plus', 'Standard'] },
      { name: 'Song Plus', type: 'CARRO', versions: ['DM-i', 'EV Premium', 'Champion DM-i'] },
      { name: 'Tan', type: 'CARRO', versions: ['EV 4WD', 'DM 4WD'] },
      { name: 'Han', type: 'CARRO', versions: ['EV 4WD', 'DM 4WD'] },
      { name: 'Seal', type: 'CARRO', versions: ['Excellence', 'Design'] },
      { name: 'King', type: 'CARRO', versions: ['1.5 DM-i', '2.0 TDM-i 4WD'] },
    ],
  },
  'Land Rover': {
    types: ['CARRO'],
    models: [
      { name: 'Discovery Sport', type: 'CARRO', versions: ['2.0 TD4 AT S', '2.0 TD4 AT SE', '2.0 TD4 AT HSE', 'P300e PHEV AT HSE'] },
      { name: 'Range Rover Evoque', type: 'CARRO', versions: ['P200 AT S', 'P200 AT SE', 'P300e PHEV AT SE', 'P300 AT R-Dynamic HSE'] },
      { name: 'Defender', type: 'CARRO', versions: ['P300 AT 90 S', 'P300 AT 110 S', 'P400e PHEV 110 SE', '2.0 TD4 AT 90 S'] },
      { name: 'Range Rover Sport', type: 'CARRO', versions: ['3.0 P400 AT HSE', 'P510e PHEV AT Autobiography'] },
    ],
  },
  Volvo: {
    types: ['CARRO', 'CAMINHAO', 'ONIBUS'],
    models: [
      { name: 'XC40', type: 'CARRO', versions: ['B3 AT', 'B4 AT', 'Recharge EV', 'P8 Recharge EV'] },
      { name: 'XC60', type: 'CARRO', versions: ['B5 AT', 'B6 AT', 'T8 PHEV AT'] },
      { name: 'XC90', type: 'CARRO', versions: ['B6 AT', 'T8 PHEV AT', 'Ultimate T8 PHEV AT'] },
      { name: 'S60', type: 'CARRO', versions: ['B5 AT', 'B6 AT', 'T8 PHEV AT'] },
      { name: 'FH 540', type: 'CAMINHAO', versions: ['FH 540 4x2 AT', 'FH 540 6x4 AT', 'FH 540 6x2 AT'] },
      { name: 'FM 370', type: 'CAMINHAO', versions: ['FM 370 4x2 AT', 'FM 370 6x4 AT'] },
      { name: 'FMX 500', type: 'CAMINHAO', versions: ['FMX 500 6x4 AT', 'FMX 500 8x4 AT'] },
      { name: 'B270F', type: 'ONIBUS', versions: ['B270F 6x2 Euro V', 'B270F 6x2 Euro VI'] },
      { name: 'B340R', type: 'ONIBUS', versions: ['B340R 6x2'] },
    ],
  },
  // ─── MOTOS ───────────────────────────────────────────────────────────────
  Yamaha: {
    types: ['MOTO'],
    models: [
      { name: 'Crypton T115', type: 'MOTO', versions: ['Crypton T115 ES'] },
      { name: 'Factor 150', type: 'MOTO', versions: ['Factor 150 UBS', 'Factor 150 ABS'] },
      { name: 'Fazer 250', type: 'MOTO', versions: ['Fazer 250 ABS', 'Fazer 250 SED ABS'] },
      { name: 'Fazer 150', type: 'MOTO', versions: ['Fazer 150 UBS', 'Fazer 150 ABS'] },
      { name: 'MT-03', type: 'MOTO', versions: ['MT-03 ABS', 'MT-03 Monster ABS'] },
      { name: 'MT-07', type: 'MOTO', versions: ['MT-07 ABS'] },
      { name: 'MT-09', type: 'MOTO', versions: ['MT-09 ABS', 'MT-09 SP ABS'] },
      { name: 'R3', type: 'MOTO', versions: ['YZF-R3 ABS', 'YZF-R3 Monster ABS'] },
      { name: 'R7', type: 'MOTO', versions: ['YZF-R7 ABS'] },
      { name: 'Crosser 150', type: 'MOTO', versions: ['Crosser 150 Z ABS', 'Crosser 150 S ABS'] },
      { name: 'Tenere 250', type: 'MOTO', versions: ['Tenere 250 ABS'] },
      { name: 'Tenere 700', type: 'MOTO', versions: ['Tenere 700 ABS', 'Tenere 700 World Rally ABS'] },
      { name: 'XMAX 250', type: 'MOTO', versions: ['XMAX 250 ABS'] },
      { name: 'NMAX 160', type: 'MOTO', versions: ['NMAX 160 ABS', 'NMAX 160 Connected ABS'] },
    ],
  },
  Kawasaki: {
    types: ['MOTO'],
    models: [
      { name: 'Z400', type: 'MOTO', versions: ['Z400 ABS'] },
      { name: 'Ninja 400', type: 'MOTO', versions: ['Ninja 400 ABS', 'Ninja 400 KRT Edition ABS'] },
      { name: 'Ninja 650', type: 'MOTO', versions: ['Ninja 650 ABS'] },
      { name: 'Z650', type: 'MOTO', versions: ['Z650 ABS', 'Z650 RS ABS'] },
      { name: 'Z900', type: 'MOTO', versions: ['Z900 ABS', 'Z900 SE ABS', 'Z900 RS ABS'] },
      { name: 'Ninja 1000SX', type: 'MOTO', versions: ['Ninja 1000SX ABS'] },
      { name: 'Versys 650', type: 'MOTO', versions: ['Versys 650 ABS', 'Versys 650 Grand Tourer ABS'] },
      { name: 'Versys 1000', type: 'MOTO', versions: ['Versys 1000 ABS', 'Versys 1000 S ABS', 'Versys 1000 SE ABS'] },
    ],
  },
  Suzuki: {
    types: ['MOTO'],
    models: [
      { name: 'V-Strom 650', type: 'MOTO', versions: ['V-Strom 650 ABS', 'V-Strom 650XT ABS'] },
      { name: 'V-Strom 1050', type: 'MOTO', versions: ['V-Strom 1050 ABS', 'V-Strom 1050DE ABS'] },
      { name: 'GSX-R750', type: 'MOTO', versions: ['GSX-R750 ABS'] },
      { name: 'GSX-S750', type: 'MOTO', versions: ['GSX-S750 ABS'] },
      { name: 'GSX-S1000', type: 'MOTO', versions: ['GSX-S1000 ABS', 'GSX-S1000GT ABS'] },
      { name: 'GSX-8S', type: 'MOTO', versions: ['GSX-8S ABS'] },
      { name: 'Hayabusa', type: 'MOTO', versions: ['Hayabusa 1340 ABS'] },
    ],
  },
  Triumph: {
    types: ['MOTO'],
    models: [
      { name: 'Street Triple', type: 'MOTO', versions: ['Street Triple 765 S ABS', 'Street Triple 765 R ABS', 'Street Triple 765 RS ABS'] },
      { name: 'Tiger 900', type: 'MOTO', versions: ['Tiger 900 GT ABS', 'Tiger 900 Rally ABS', 'Tiger 900 Rally Pro ABS'] },
      { name: 'Bonneville T120', type: 'MOTO', versions: ['Bonneville T120 ABS', 'Bonneville T120 Black ABS'] },
      { name: 'Speed Triple', type: 'MOTO', versions: ['Speed Triple 1200 RS ABS', 'Speed Triple 1200 RR ABS'] },
      { name: 'Trident 660', type: 'MOTO', versions: ['Trident 660 ABS'] },
      { name: 'Scrambler 1200', type: 'MOTO', versions: ['Scrambler 1200 XC ABS', 'Scrambler 1200 XE ABS'] },
    ],
  },
  'Royal Enfield': {
    types: ['MOTO'],
    models: [
      { name: 'Meteor 350', type: 'MOTO', versions: ['Meteor 350 Fireball', 'Meteor 350 Stellar', 'Meteor 350 Supernova'] },
      { name: 'Himalayan 450', type: 'MOTO', versions: ['Himalayan 450 Base', 'Himalayan 450 Adventure'] },
      { name: 'Classic 350', type: 'MOTO', versions: ['Classic 350 Redditch', 'Classic 350 Signals', 'Classic 350 Dark'] },
      { name: 'Hunter 350', type: 'MOTO', versions: ['Hunter 350 Factory', 'Hunter 350 Metro', 'Hunter 350 Rebel'] },
      { name: 'Interceptor 650', type: 'MOTO', versions: ['Interceptor 650 Chrome', 'Interceptor 650 Orange Crush'] },
      { name: 'Continental GT 650', type: 'MOTO', versions: ['Continental GT 650 Chrome', 'Continental GT 650 Ventura Blue'] },
    ],
  },
  // ─── CAMINHOES ───────────────────────────────────────────────────────────
  Scania: {
    types: ['CAMINHAO'],
    models: [
      { name: 'P 360', type: 'CAMINHAO', versions: ['P 360 6x2 MT', 'P 360 6x4 MT'] },
      { name: 'G 420', type: 'CAMINHAO', versions: ['G 420 4x2 AT', 'G 420 6x4 AT'] },
      { name: 'R 500', type: 'CAMINHAO', versions: ['R 500 4x2 AT', 'R 500 6x4 AT'] },
      { name: 'S 540', type: 'CAMINHAO', versions: ['S 540 4x2 AT', 'S 540 6x4 AT'] },
      { name: 'XT 540', type: 'CAMINHAO', versions: ['XT 540 8x4 AT'] },
    ],
  },
  MAN: {
    types: ['CAMINHAO'],
    models: [
      { name: 'TGM', type: 'CAMINHAO', versions: ['TGM 13.250 MT', 'TGM 15.250 MT', 'TGM 26.280 MT'] },
      { name: 'TGS', type: 'CAMINHAO', versions: ['TGS 26.400 AT', 'TGS 33.430 AT'] },
      { name: 'TGX', type: 'CAMINHAO', versions: ['TGX 28.480 AT', 'TGX 33.480 AT'] },
    ],
  },
  Iveco: {
    types: ['CAMINHAO', 'VAN'],
    models: [
      { name: 'Daily', type: 'VAN', versions: ['Daily 35S14 Furgao', 'Daily 35S17 Furgao', 'Daily 35S17 Minibus', 'Daily 55C16 Carroceria', 'Daily 70C17 Carroceria'] },
      { name: 'Trakker', type: 'CAMINHAO', versions: ['Trakker 380 6x4', 'Trakker 440 8x4'] },
      { name: 'Stralis', type: 'CAMINHAO', versions: ['Stralis 480 4x2 AT', 'Stralis 480 6x4 AT'] },
    ],
  },
};

/** Retorna as marcas disponíveis para um tipo de veículo, em ordem alfabética */
export function getBrandsForType(vehicleType: VehicleCatalogType): string[] {
  return Object.keys(vehicleCatalog)
    .filter((brand) => vehicleCatalog[brand].types.includes(vehicleType))
    .sort((a, b) => a.localeCompare(b));
}

/** Retorna os modelos base de uma marca para um tipo de veículo */
export function getModelsForBrand(brand: string, vehicleType: VehicleCatalogType): VehicleModelData[] {
  const entry = vehicleCatalog[brand];
  if (!entry) return [];
  return entry.models.filter((m) => m.type === vehicleType);
}

/** Retorna as versões de um modelo base */
export function getVersionsForModel(brand: string, vehicleType: VehicleCatalogType, modelName: string): string[] {
  const models = getModelsForBrand(brand, vehicleType);
  return models.find((m) => m.name === modelName)?.versions ?? [];
}

/** Tenta encontrar o modelo base a partir de uma versão salva */
export function findBaseModel(brand: string, vehicleType: VehicleCatalogType, savedVersion: string): string {
  const models = getModelsForBrand(brand, vehicleType);
  const found = models.find((m) => m.versions.includes(savedVersion) || m.name === savedVersion);
  return found?.name ?? '';
}
