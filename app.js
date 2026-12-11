/* ==========================================================================
   LUXURY AUTO — Complete Frontend Application (Vanilla ES6+ & LocalStorage)
   ========================================================================== */

(() => {
  'use strict';

  // Safe LocalStorage Helpers
  const STORAGE_KEYS = {
    THEME: 'luxury_auto_theme_v1',
    LANG: 'luxury_auto_lang_v1',
    FAVORITES: 'luxury_auto_favorites_v1',
    CART: 'luxury_auto_cart_v1',
    COMPARE: 'luxury_auto_compare_v1',
    RECENT: 'luxury_auto_recent_v1',
    ORDERS: 'luxury_auto_orders_v1'
  };

  function safeStorageGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota or private mode storage restrictions gracefully
    }
  }

  // Fallback SVG image for offline/error resilience (no broken image icon ever)
  const FALLBACK_CAR_IMAGE =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
        <rect width="800" height="500" fill="#0D1119"/>
        <circle cx="400" cy="250" r="220" fill="#D4AF37" fill-opacity="0.06"/>
        <path d="M135 315C150 265 215 215 305 205L430 198C510 198 585 235 645 280L675 302C682 308 684 322 670 330H130C122 325 130 320 135 315Z" stroke="#D4AF37" stroke-width="5" fill="#141A26"/>
        <circle cx="240" cy="332" r="44" fill="#080A0F" stroke="#D4AF37" stroke-width="5"/>
        <circle cx="560" cy="332" r="44" fill="#080A0F" stroke="#D4AF37" stroke-width="5"/>
        <text x="400" y="115" text-anchor="middle" fill="#D4AF37" font-family="Georgia,serif" font-size="28" letter-spacing="6">LUXURY AUTO</text>
      </svg>`
    );

  // Full 240-Car Verified Catalog (Injected during build)
  const CARS_CATALOG = [
  {
    "id": 1,
    "brand": "BMW",
    "model": "M2 Coupe (G87)",
    "year": 2025,
    "price": 65500,
    "originalPrice": 65500,
    "color": "Blue",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 473,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 285,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/BMW_M2_CS_%28G87%29_DSC_9723.jpg/960px-BMW_M2_CS_%28G87%29_DSC_9723.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/BMW_M2_CS_%28G87%29_DSC_9730.jpg/960px-BMW_M2_CS_%28G87%29_DSC_9730.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/BMW_G87_M2_1X7A6997.jpg/960px-BMW_G87_M2_1X7A6997.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 2,
    "brand": "BMW",
    "model": "M3 Competition (G80)",
    "year": 2025,
    "price": 80275,
    "originalPrice": 84500,
    "color": "Green",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 523,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 290,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/BMW_M3_Competition_%28G80%29_1X7A1573.jpg/960px-BMW_M3_Competition_%28G80%29_1X7A1573.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/BMW_M3_Competition_%28G80%29_1X7A0170.jpg/960px-BMW_M3_Competition_%28G80%29_1X7A0170.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/BMW_M3_Competition_%28G80%29_IMG_1176.jpg/960px-BMW_M3_Competition_%28G80%29_IMG_1176.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 5
  },
  {
    "id": 3,
    "brand": "BMW",
    "model": "M3 Competition Touring (G81)",
    "year": 2025,
    "price": 108000,
    "originalPrice": 108000,
    "color": "Black",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 523,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 280,
    "acceleration": 3.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Aulitzky_M3_Competition_Touring%2C_EMS_2023%2C_Essen_%28P1160951%29.jpg/960px-Aulitzky_M3_Competition_Touring%2C_EMS_2023%2C_Essen_%28P1160951%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/BMW_M3_COMPETITION_TOURING_%28G81%29_China.jpg/960px-BMW_M3_COMPETITION_TOURING_%28G81%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/2022_BMW_M3_Touring_G81_FOS22.jpg/960px-2022_BMW_M3_Touring_G81_FOS22.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 4,
    "brand": "BMW",
    "model": "M4 Competition Coupe (G82)",
    "year": 2025,
    "price": 82908,
    "originalPrice": 88200,
    "color": "Yellow",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 523,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 290,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/BMW_M4_CS_%28G82%29_VR46_Edition_IAA_2025_DSC_1308.jpg/960px-BMW_M4_CS_%28G82%29_VR46_Edition_IAA_2025_DSC_1308.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/BMW_M4_%28G82%29_1X7A0155.jpg/960px-BMW_M4_%28G82%29_1X7A0155.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/BMW_M4_in_der_BMW_Welt.jpg/960px-BMW_M4_in_der_BMW_Welt.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 6
  },
  {
    "id": 5,
    "brand": "BMW",
    "model": "M4 CSL (G82)",
    "year": 2024,
    "price": 142000,
    "originalPrice": 142000,
    "color": "Gray",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 543,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 307,
    "acceleration": 3.6,
    "mileage": 1200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/BMW_M4_CSL_IMG_7638.jpg/960px-BMW_M4_CSL_IMG_7638.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/BMW_M4%2C_EMS_23%2C_Essen_%28P1170092%29.jpg/960px-BMW_M4%2C_EMS_23%2C_Essen_%28P1170092%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/BMW_M4_%28G83%29_1X7A7098.jpg/960px-BMW_M4_%28G83%29_1X7A7098.jpg"
    ],
    "rating": 4.98,
    "inStock": "Limited",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 6,
    "brand": "BMW",
    "model": "M5 Sedan (G90)",
    "year": 2025,
    "price": 121900,
    "originalPrice": 121900,
    "color": "Gray",
    "engine": "4.4L V8 Plug-in Hybrid",
    "horsepower": 717,
    "fuelType": "Hybrid",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 305,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/BMW_M5_mule%2C_Munich_%28P1190468%29.jpg/960px-BMW_M5_mule%2C_Munich_%28P1190468%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9648.jpg/960px-BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9648.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9764.jpg/960px-BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9764.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 7,
    "brand": "BMW",
    "model": "M5 CS (F90)",
    "year": 2023,
    "price": 138105,
    "originalPrice": 148500,
    "color": "Green",
    "engine": "4.4L V8 TwinPower Turbo",
    "horsepower": 627,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 305,
    "acceleration": 2.9,
    "mileage": 4800,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2018_BMW_M5_Automatic_4.4.jpg/960px-2018_BMW_M5_Automatic_4.4.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/BMW_M5_%28F90%29_1X7A6242.jpg/960px-BMW_M5_%28F90%29_1X7A6242.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/BMW_M5_%28F90%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg/960px-BMW_M5_%28F90%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 7
  },
  {
    "id": 8,
    "brand": "BMW",
    "model": "M8 Competition Coupe (F92)",
    "year": 2024,
    "price": 127696,
    "originalPrice": 138800,
    "color": "Black",
    "engine": "4.4L V8 TwinPower Turbo",
    "horsepower": 617,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 305,
    "acceleration": 3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/BMW_M8_%28F92%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_M8_%28F92%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/BMW_M8_%28F92%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-BMW_M8_%28F92%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/BMW_M8_Competition_%28F92%29_Greater_Toronto_Area%2C_Canada.jpg/960px-BMW_M8_Competition_%28F92%29_Greater_Toronto_Area%2C_Canada.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 8
  },
  {
    "id": 9,
    "brand": "BMW",
    "model": "M8 Competition Gran Coupe",
    "year": 2024,
    "price": 133475,
    "originalPrice": 140500,
    "color": "Blue",
    "engine": "4.4L V8 TwinPower Turbo",
    "horsepower": 617,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 305,
    "acceleration": 3.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/BMW_M8_Gran_Coupe_Competition_%28Facelift%29_1X7A6106.jpg/960px-BMW_M8_Gran_Coupe_Competition_%28Facelift%29_1X7A6106.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/BMW_M8_Gran_Coup%C3%A9_%28F93%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_M8_Gran_Coup%C3%A9_%28F93%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/BMW_M8_Gran_Coupe%2C_front.jpg/960px-BMW_M8_Gran_Coupe%2C_front.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 10,
    "brand": "BMW",
    "model": "128ti (F40)",
    "year": 2024,
    "price": 37350,
    "originalPrice": 41500,
    "color": "White",
    "engine": "2.0L I4 TwinPower Turbo",
    "horsepower": 262,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 6.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/BMW_F40_IMG_4894.jpg/960px-BMW_F40_IMG_4894.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/BMW_F40_128ti_IMG_4142.jpg/960px-BMW_F40_128ti_IMG_4142.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/BMW_F40_1X7A1835.jpg/960px-BMW_F40_1X7A1835.jpg"
    ],
    "rating": 4.65,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 10
  },
  {
    "id": 11,
    "brand": "BMW",
    "model": "M240i xDrive Coupe (G42)",
    "year": 2025,
    "price": 53400,
    "originalPrice": 53400,
    "color": "Purple",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 382,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/BMW_G42_M240i_IMG_1914.jpg/960px-BMW_G42_M240i_IMG_1914.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/BMW_G42_M240i_1X7A0842.jpg/960px-BMW_G42_M240i_1X7A0842.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/BMW_G42_M240i_xDrive_Black_Sapphire_Metallic_%2847%29.jpg/960px-BMW_G42_M240i_xDrive_Black_Sapphire_Metallic_%2847%29.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 12,
    "brand": "BMW",
    "model": "228i xDrive Gran Coupe",
    "year": 2024,
    "price": 37168,
    "originalPrice": 40400,
    "color": "White",
    "engine": "2.0L I4 TwinPower Turbo",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 240,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/BMW_2_SERIES_GRAN_COUPE_%28F44%29_China.jpg/960px-BMW_2_SERIES_GRAN_COUPE_%28F44%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/BMW_2_SERIES_GRAN_COUPE_%28F44%29_China_%286%29.jpg/960px-BMW_2_SERIES_GRAN_COUPE_%28F44%29_China_%286%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/BMW_2_SERIES_GRAN_COUPE_%28F44%29_China_%282%29.jpg/960px-BMW_2_SERIES_GRAN_COUPE_%28F44%29_China_%282%29.jpg"
    ],
    "rating": 4.6,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 8
  },
  {
    "id": 13,
    "brand": "BMW",
    "model": "330i Sedan (G20)",
    "year": 2025,
    "price": 43653,
    "originalPrice": 45950,
    "color": "Gray",
    "engine": "2.0L I4 TwinPower Turbo",
    "horsepower": 255,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg/960px-BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%289%29.jpg/960px-BMW_330i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%289%29.jpg"
    ],
    "rating": 4.78,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 14,
    "brand": "BMW",
    "model": "M340i xDrive (G20)",
    "year": 2025,
    "price": 61600,
    "originalPrice": 61600,
    "color": "Blue",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 386,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/BMW_M340i_%28G20%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_M340i_%28G20%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/BMW_M340i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-BMW_M340i_%28G20%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/BMW_G20_LCI_M340i_Black_Sapphire_Metallic_%285%29.jpg/960px-BMW_G20_LCI_M340i_Black_Sapphire_Metallic_%285%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 15,
    "brand": "BMW",
    "model": "430i Coupe (G22)",
    "year": 2025,
    "price": 48598,
    "originalPrice": 51700,
    "color": "Red",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 255,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/2020_BMW_4.jpg/960px-2020_BMW_4.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/BMW_G22_1X7A5812_%28cropped%29.jpg/960px-BMW_G22_1X7A5812_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/BMW_G22_IMG_5705.jpg/960px-BMW_G22_IMG_5705.jpg"
    ],
    "rating": 4.75,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 6
  },
  {
    "id": 16,
    "brand": "BMW",
    "model": "M440i xDrive Gran Coupe",
    "year": 2025,
    "price": 65200,
    "originalPrice": 65200,
    "color": "Green",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 386,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_IMG_2400.jpg/960px-2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_IMG_2400.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_DSC_9803_%28cropped%29.jpg/960px-2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_DSC_9803_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_DSC_9803.jpg/960px-2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_DSC_9803.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 17,
    "brand": "BMW",
    "model": "530i xDrive (G60)",
    "year": 2025,
    "price": 57855,
    "originalPrice": 60900,
    "color": "Silver",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 255,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/BMW_G60_520i_1X7A2443.jpg/960px-BMW_G60_520i_1X7A2443.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/BMW_5_SERIES_LWB_SEDAN_%28G60%29_China.jpg/960px-BMW_5_SERIES_LWB_SEDAN_%28G60%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/BMW_5-series_%28G60%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_5-series_%28G60%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.8,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 18,
    "brand": "BMW",
    "model": "540i xDrive (G60)",
    "year": 2025,
    "price": 67500,
    "originalPrice": 67500,
    "color": "Black",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/BMW_540i_%28G30%29_China.jpg/960px-BMW_540i_%28G30%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/BMW_540i_%28G30%29_China_%284%29.jpg/960px-BMW_540i_%28G30%29_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/BMW_540i_%28G30%29_China_%283%29.jpg/960px-BMW_540i_%28G30%29_China_%283%29.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 19,
    "brand": "BMW",
    "model": "640i xDrive Gran Turismo",
    "year": 2023,
    "price": 62656,
    "originalPrice": 71200,
    "color": "Silver",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 333,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.3,
    "mileage": 9500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/BMW_6_SERIES_GT_LCI_%28G32%29_Malaysia_%282%29.jpg/960px-BMW_6_SERIES_GT_LCI_%28G32%29_Malaysia_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/BMW_6_SERIES_GT_LCI_%28G32%29_Malaysia_%281%29.jpg/960px-BMW_6_SERIES_GT_LCI_%28G32%29_Malaysia_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Moscow%2C_BMW_G32_%28series_6_GT%29_white%2C_Sept_2025_01-1.jpg/960px-Moscow%2C_BMW_G32_%28series_6_GT%29_white%2C_Sept_2025_01-1.jpg"
    ],
    "rating": 4.72,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 12
  },
  {
    "id": 20,
    "brand": "BMW",
    "model": "740i Sedan (G70)",
    "year": 2025,
    "price": 97300,
    "originalPrice": 97300,
    "color": "Black",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/BMW_7-Series_%28G70%29_750e_1X7A1899.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1899.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_7-Series_%28G70%29_750e_IMG_9358.jpg/960px-BMW_7-Series_%28G70%29_750e_IMG_9358.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 21,
    "brand": "BMW",
    "model": "760i xDrive (G70)",
    "year": 2025,
    "price": 116448,
    "originalPrice": 121300,
    "color": "Gray",
    "engine": "4.4L V8 Mild Hybrid",
    "horsepower": 536,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/BMW_7_SERIES_LWB_%28G11%29_China_%282%29.jpg/960px-BMW_7_SERIES_LWB_%28G11%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/BMW_730_LI_%28G11%29_China%282%29.jpg/960px-BMW_730_LI_%28G11%29_China%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/BMW_730_LI_%28G11%29_China%283%29.jpg/960px-BMW_730_LI_%28G11%29_China%283%29.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 22,
    "brand": "BMW",
    "model": "840i Coupe (G15)",
    "year": 2024,
    "price": 85374,
    "originalPrice": 91800,
    "color": "Blue",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 335,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%284%29.jpg/960px-BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%283%29.jpg/960px-BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%285%29.jpg/960px-BMW_8_SERIES_GRAN_COUPE_%28G15%29_China_%285%29.jpg"
    ],
    "rating": 4.83,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 7
  },
  {
    "id": 23,
    "brand": "BMW",
    "model": "M850i xDrive Convertible",
    "year": 2024,
    "price": 109155,
    "originalPrice": 114900,
    "color": "White",
    "engine": "4.4L V8 TwinPower Turbo",
    "horsepower": 523,
    "fuelType": "Petrol",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 3.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/2019_BMW_8-Series_M850i_xDrive_Convertible.jpg/960px-2019_BMW_8-Series_M850i_xDrive_Convertible.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/BMW_E46_2C_LCI_3_Series_Convertible_Black_II_%288%29.jpg/960px-BMW_E46_2C_LCI_3_Series_Convertible_Black_II_%288%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/BMW_2_SERIES_CONVERTIBLE_%28F23%29_China_%288%29.jpg/960px-BMW_2_SERIES_CONVERTIBLE_%28F23%29_China_%288%29.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 5
  },
  {
    "id": 24,
    "brand": "BMW",
    "model": "X1 M35i xDrive (U11)",
    "year": 2025,
    "price": 50900,
    "originalPrice": 50900,
    "color": "Orange",
    "engine": "2.0L I4 TwinPower Turbo",
    "horsepower": 312,
    "fuelType": "Petrol",
    "transmission": "7-Speed DCT",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_U11_X1_M35i_DSC_9809.jpg/960px-BMW_U11_X1_M35i_DSC_9809.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/BMW_U11_X1_M35i_IMG_0023_%28cropped%29.jpg/960px-BMW_U11_X1_M35i_IMG_0023_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/BMW_U11_X1_M35i_IMG_0023.jpg/960px-BMW_U11_X1_M35i_IMG_0023.jpg"
    ],
    "rating": 4.76,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 25,
    "brand": "BMW",
    "model": "X2 M35i xDrive (U10)",
    "year": 2025,
    "price": 50304,
    "originalPrice": 52400,
    "color": "Red",
    "engine": "2.0L I4 TwinPower Turbo",
    "horsepower": 312,
    "fuelType": "Petrol",
    "transmission": "7-Speed DCT",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/BMW_U10_X2_M35i_IMG_9921.jpg/960px-BMW_U10_X2_M35i_IMG_9921.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/BMW_U10_X2_M35i_IMG_9777.jpg/960px-BMW_U10_X2_M35i_IMG_9777.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/BMW_U10_1X7A2456.jpg/960px-BMW_U10_1X7A2456.jpg"
    ],
    "rating": 4.74,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 26,
    "brand": "BMW",
    "model": "X3 M40i (G01)",
    "year": 2024,
    "price": 59126,
    "originalPrice": 62900,
    "color": "White",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 382,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/2018_BMW_X3_xDrive30d_M_Sport_Automatic_3.0_Front.jpg/960px-2018_BMW_X3_xDrive30d_M_Sport_Automatic_3.0_Front.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2023_BMW_G01_X3_M40i_DSC_7394.jpg/960px-2023_BMW_G01_X3_M40i_DSC_7394.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/BMW_X3_M_%28G01%29_1X7A6435.jpg/960px-BMW_X3_M_%28G01%29_1X7A6435.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 27,
    "brand": "BMW",
    "model": "X3 M Competition (F97)",
    "year": 2024,
    "price": 79705,
    "originalPrice": 83900,
    "color": "Blue",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 503,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 285,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/BMW_X3M_%28F97%29_Greater_Toronto_Area%2C_Canada.jpg/960px-BMW_X3M_%28F97%29_Greater_Toronto_Area%2C_Canada.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/BMW_X3_M_%28G01%29_1X7A6436.jpg/960px-BMW_X3_M_%28G01%29_1X7A6436.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/BMW_X3_M_%28G01%29_1X7A6435.jpg/960px-BMW_X3_M_%28G01%29_1X7A6435.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 28,
    "brand": "BMW",
    "model": "X4 M40i (G02)",
    "year": 2024,
    "price": 66700,
    "originalPrice": 66700,
    "color": "Gray",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 382,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/BMW_X4_M_Competition_%28G02%29_FL_IMG_6824.jpg/960px-BMW_X4_M_Competition_%28G02%29_FL_IMG_6824.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/BMW_X4_M_Competition_%28G02%29_DSC_7412.jpg/960px-BMW_X4_M_Competition_%28G02%29_DSC_7412.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/BMW_X4_M_Competition_%28G02%29_DSC_7412_%28cropped%29.jpg/960px-BMW_X4_M_Competition_%28G02%29_DSC_7412_%28cropped%29.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 29,
    "brand": "BMW",
    "model": "X4 M Competition (F98)",
    "year": 2024,
    "price": 81282,
    "originalPrice": 87400,
    "color": "Yellow",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 503,
    "fuelType": "Petrol",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 285,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/BMW_X4M_%28F98%29_Miami_Metro_Area%2C_USA.jpg/960px-BMW_X4M_%28F98%29_Miami_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/BMW_X4M_Competition_%28F98%29_Washington_DC_%281.1%29.jpg/960px-BMW_X4M_Competition_%28F98%29_Washington_DC_%281.1%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/BMW_X4M_Competition_%28F98%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-BMW_X4M_Competition_%28F98%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 7
  },
  {
    "id": 30,
    "brand": "BMW",
    "model": "X5 xDrive40i (G05)",
    "year": 2025,
    "price": 68600,
    "originalPrice": 68600,
    "color": "Black",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/BMW_X5_M_%28G05%29_1X7A7047.jpg/960px-BMW_X5_M_%28G05%29_1X7A7047.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/BMW_X5_%28G05%29_China.jpg/960px-BMW_X5_%28G05%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/BMW_X5_%28G05%29_China_%284%29.jpg/960px-BMW_X5_%28G05%29_China_%284%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 31,
    "brand": "BMW",
    "model": "X5 M Competition (F95)",
    "year": 2025,
    "price": 120840,
    "originalPrice": 127200,
    "color": "Blue",
    "engine": "4.4L V8 Mild Hybrid",
    "horsepower": 617,
    "fuelType": "Hybrid",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 290,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/BMW_X5_M_%28F95%29_China.jpg/960px-BMW_X5_M_%28F95%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/BMW_X5_M50i_F95_Black_Sapphire_Metallic_diplomatic.jpg/960px-BMW_X5_M50i_F95_Black_Sapphire_Metallic_diplomatic.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/BMW_X5M_%28F95%29_Greater_Toronto_Area%2C_Canada.jpg/960px-BMW_X5M_%28F95%29_Greater_Toronto_Area%2C_Canada.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 32,
    "brand": "BMW",
    "model": "X6 xDrive40i (G06)",
    "year": 2025,
    "price": 74500,
    "originalPrice": 74500,
    "color": "Green",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/BMW_X6_Stratstone.jpg/960px-BMW_X6_Stratstone.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/2023_BMW_X6_M_%28G06%29_1X7A1641.jpg/960px-2023_BMW_X6_M_%28G06%29_1X7A1641.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/2023_BMW_X6_M_%28G06%29_IMG_8293.jpg/960px-2023_BMW_X6_M_%28G06%29_IMG_8293.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 33,
    "brand": "BMW",
    "model": "X6 M Competition (F96)",
    "year": 2025,
    "price": 123046,
    "originalPrice": 130900,
    "color": "Black",
    "engine": "4.4L V8 Mild Hybrid",
    "horsepower": 617,
    "fuelType": "Hybrid",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 290,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/BMW_X6M_Competition_%28F96%29_Washington_DC_%281%29.jpg/960px-BMW_X6M_Competition_%28F96%29_Washington_DC_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA_%285%29.jpg/960px-BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA_%285%29.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 34,
    "brand": "BMW",
    "model": "X7 xDrive40i (G07)",
    "year": 2025,
    "price": 84500,
    "originalPrice": 84500,
    "color": "White",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 245,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/BMW_G07_X7_M60i_DSC_8564.jpg/960px-BMW_G07_X7_M60i_DSC_8564.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/BMW_G07_1X7A1696.jpg/960px-BMW_G07_1X7A1696.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/BMW_G07_X7_M60i_1X7A7226.jpg/960px-BMW_G07_X7_M60i_1X7A7226.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 35,
    "brand": "BMW",
    "model": "X7 M60i xDrive (G07)",
    "year": 2025,
    "price": 107424,
    "originalPrice": 111900,
    "color": "Gray",
    "engine": "4.4L V8 Mild Hybrid",
    "horsepower": 523,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Steptronic",
    "topSpeed": 250,
    "acceleration": 4.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/BMW_G07_X7_M60i_DSC_8564.jpg/960px-BMW_G07_X7_M60i_DSC_8564.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/BMW_G07_X7_M60i_1X7A7226.jpg/960px-BMW_G07_X7_M60i_1X7A7226.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/BMW_X7_M60i_%28G07%29_Miami_Metro_Area%2C_USA.jpg/960px-BMW_X7_M60i_%28G07%29_Miami_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 36,
    "brand": "BMW",
    "model": "XM Label Red (G09)",
    "year": 2025,
    "price": 170200,
    "originalPrice": 185000,
    "color": "Black",
    "engine": "4.4L V8 Plug-in Hybrid",
    "horsepower": 738,
    "fuelType": "Hybrid",
    "transmission": "8-Speed M Steptronic",
    "topSpeed": 290,
    "acceleration": 3.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/BMW_XM_%28G09%29_IMG_7778.jpg/960px-BMW_XM_%28G09%29_IMG_7778.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/BMW_XM_%28G09%29_1X7A1504.jpg/960px-BMW_XM_%28G09%29_1X7A1504.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/BMW_XM_%28G09%29_IMG_7781.jpg/960px-BMW_XM_%28G09%29_IMG_7781.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 8
  },
  {
    "id": 37,
    "brand": "BMW",
    "model": "Z4 M40i Roadster (G29)",
    "year": 2025,
    "price": 67200,
    "originalPrice": 67200,
    "color": "Red",
    "engine": "3.0L I6 TwinPower Turbo",
    "horsepower": 382,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 250,
    "acceleration": 4.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946.jpg/960px-BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/BMW_Z4_M40i.jpg/960px-BMW_Z4_M40i.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/BMW_G29_Z4_M40i_%28Facelift%29_1X7A6948.jpg/960px-BMW_G29_Z4_M40i_%28Facelift%29_1X7A6948.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 38,
    "brand": "BMW",
    "model": "i4 M50 Gran Coupe",
    "year": 2025,
    "price": 67165,
    "originalPrice": 70700,
    "color": "Blue",
    "engine": "Dual Electric Motors",
    "horsepower": 536,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 225,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/BMW_i4_M50_1X7A7379.jpg/960px-BMW_i4_M50_1X7A7379.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/BMW_i4_M50_%28Singapore%29.jpg/960px-BMW_i4_M50_%28Singapore%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2022_BMW_i4_M50_%2829361%29.jpg/960px-2022_BMW_i4_M50_%2829361%29.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 5
  },
  {
    "id": 39,
    "brand": "BMW",
    "model": "i5 M60 xDrive (G60)",
    "year": 2025,
    "price": 84100,
    "originalPrice": 84100,
    "color": "Gray",
    "engine": "Dual Electric Motors",
    "horsepower": 593,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 230,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/BMW_i5_%28G60%29_China.jpg/960px-BMW_i5_%28G60%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/BMW_i5_%28G60%29_China_%282%29.jpg/960px-BMW_i5_%28G60%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/BMW_i5_%28G60%29_China_%283%29.jpg/960px-BMW_i5_%28G60%29_China_%283%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 40,
    "brand": "BMW",
    "model": "i7 xDrive60 (G70)",
    "year": 2025,
    "price": 116748,
    "originalPrice": 124200,
    "color": "Silver",
    "engine": "Dual Electric Motors",
    "horsepower": 536,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 240,
    "acceleration": 4.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/BMW_7-Series_%28G70%29_750e_1X7A1899.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1899.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/BMW_7-Series_%28G70%29_750e_1X7A1897.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1897.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 6
  },
  {
    "id": 41,
    "brand": "BMW",
    "model": "i7 M70 xDrive (G70)",
    "year": 2025,
    "price": 168500,
    "originalPrice": 168500,
    "color": "Black",
    "engine": "Dual Electric Motors",
    "horsepower": 650,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 250,
    "acceleration": 3.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/BMW_i7_M70_IAA_2023_1X7A0764.jpg/960px-BMW_i7_M70_IAA_2023_1X7A0764.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/BMW_i7_M70_1X7A2463.jpg/960px-BMW_i7_M70_1X7A2463.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/BMW_i7_M70_1X7A2465.jpg/960px-BMW_i7_M70_1X7A2465.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 42,
    "brand": "BMW",
    "model": "iX xDrive50 (I20)",
    "year": 2025,
    "price": 81143,
    "originalPrice": 87250,
    "color": "White",
    "engine": "Dual Electric Motors",
    "horsepower": 516,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 200,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg/960px-BMW_iX_%28I20%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 7
  },
  {
    "id": 43,
    "brand": "BMW",
    "model": "iX M60 (I20)",
    "year": 2025,
    "price": 105925,
    "originalPrice": 111500,
    "color": "Gray",
    "engine": "Dual Electric Motors",
    "horsepower": 610,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 250,
    "acceleration": 3.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/BMW_iX_M60_1X7A2458.jpg/960px-BMW_iX_M60_1X7A2458.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/BMW_iX_IAA_2021_1X7A0204.jpg/960px-BMW_iX_IAA_2021_1X7A0204.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/BMW_iX_M60_1X7A2459.jpg/960px-BMW_iX_M60_1X7A2459.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 5
  },
  {
    "id": 44,
    "brand": "BMW",
    "model": "iX1 xDrive30 (U11)",
    "year": 2025,
    "price": 56500,
    "originalPrice": 56500,
    "color": "Green",
    "engine": "Dual Electric Motors",
    "horsepower": 308,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 180,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/BMW_iX1_1X7A6827.jpg/960px-BMW_iX1_1X7A6827.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/BMW_iX1_1X7A6829.jpg/960px-BMW_iX1_1X7A6829.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/BMW_iX1_1X7A7227.jpg/960px-BMW_iX1_1X7A7227.jpg"
    ],
    "rating": 4.76,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 45,
    "brand": "BMW",
    "model": "iX3 M Sport (G08)",
    "year": 2024,
    "price": 58968,
    "originalPrice": 64800,
    "color": "Blue",
    "engine": "Rear Electric Motor",
    "horsepower": 282,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 180,
    "acceleration": 6.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/BMW_iX3_NA5_IAA_2025_DSC_1684.jpg/960px-BMW_iX3_NA5_IAA_2025_DSC_1684.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/BMW_iX3_NA5_IMG_5333.jpg/960px-BMW_iX3_NA5_IMG_5333.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/BMW_iX3_NA5_IAA_2025_DSC_2486.jpg/960px-BMW_iX3_NA5_IAA_2025_DSC_2486.jpg"
    ],
    "rating": 4.74,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 9
  },
  {
    "id": 46,
    "brand": "BMW",
    "model": "i8 Coupe",
    "year": 2020,
    "price": 100800,
    "originalPrice": 112000,
    "color": "Silver",
    "engine": "1.5L I3 Plug-in Hybrid",
    "horsepower": 369,
    "fuelType": "Hybrid",
    "transmission": "6-Speed Automatic",
    "topSpeed": 250,
    "acceleration": 4.2,
    "mileage": 18500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/BMW_i8_Coup%C3%A9_front_view_%28April_6%2C_2025%29.jpg/960px-BMW_i8_Coup%C3%A9_front_view_%28April_6%2C_2025%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/BMW_i8_Coup%C3%A9_rear_view_%28April_6%2C_2025%29.jpg/960px-BMW_i8_Coup%C3%A9_rear_view_%28April_6%2C_2025%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2015_BMW_i8_%28I12%29_coupe_%2825955845225%29.jpg/960px-2015_BMW_i8_%28I12%29_coupe_%2825955845225%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 10
  },
  {
    "id": 47,
    "brand": "BMW",
    "model": "i3s Edition",
    "year": 2022,
    "price": 28600,
    "originalPrice": 32500,
    "color": "Blue",
    "engine": "Rear Electric Motor",
    "horsepower": 181,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 6.8,
    "mileage": 14000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/BMW_i3s_Unique-Forever-Edition_IMG_0104.jpg/960px-BMW_i3s_Unique-Forever-Edition_IMG_0104.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/BMW_i3s%2C_IAA_2017%2C_Frankfurt_%281Y7A3292%29.jpg/960px-BMW_i3s%2C_IAA_2017%2C_Frankfurt_%281Y7A3292%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/BMW_i3s%2C_IAA_2017%2C_Frankfurt_%281Y7A3295%29.jpg/960px-BMW_i3s%2C_IAA_2017%2C_Frankfurt_%281Y7A3295%29.jpg"
    ],
    "rating": 4.62,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 12
  },
  {
    "id": 48,
    "brand": "BMW",
    "model": "Alpina B8 Gran Coupe",
    "year": 2025,
    "price": 151500,
    "originalPrice": 151500,
    "color": "Green",
    "engine": "4.4L V8 Bi-Turbo",
    "horsepower": 612,
    "fuelType": "Petrol",
    "transmission": "8-Speed Switch-Tronic",
    "topSpeed": 324,
    "acceleration": 3.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/2022_BMW_Alpina_B8_Gran_Coupe.jpg/960px-2022_BMW_Alpina_B8_Gran_Coupe.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/BMW_Alpina_B8_4%2C6_Coup%C3%A9_%284653538046%29.jpg/960px-BMW_Alpina_B8_4%2C6_Coup%C3%A9_%284653538046%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/BMW_Alpina_B8_4.6_Coup%C3%A9_E36_%287712800700%29.jpg/960px-BMW_Alpina_B8_4.6_Coup%C3%A9_E36_%287712800700%29.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 49,
    "brand": "BMW",
    "model": "Alpina XB7",
    "year": 2025,
    "price": 152400,
    "originalPrice": 152400,
    "color": "Blue",
    "engine": "4.4L V8 Bi-Turbo",
    "horsepower": 631,
    "fuelType": "Petrol",
    "transmission": "8-Speed Switch-Tronic",
    "topSpeed": 290,
    "acceleration": 3.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Alpina_XB7_Auto_Zuerich_2021_IMG_0069.jpg/960px-Alpina_XB7_Auto_Zuerich_2021_IMG_0069.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Alpina_XB7_Auto_Zuerich_2021_IMG_0067.jpg/960px-Alpina_XB7_Auto_Zuerich_2021_IMG_0067.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Alpina_XB7_%28facelift%29_DSC_7270.jpg/960px-Alpina_XB7_%28facelift%29_DSC_7270.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 50,
    "brand": "BMW",
    "model": "Z8 Roadster (E52)",
    "year": 2003,
    "price": 235000,
    "originalPrice": 235000,
    "color": "Silver",
    "engine": "4.9L V8 Naturally Aspirated",
    "horsepower": 394,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 21000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/BMW_Z8_-_Armaturenbrett_%282009-05-20%29.JPG/960px-BMW_Z8_-_Armaturenbrett_%282009-05-20%29.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/BMW_Z8_%282009-05-20%29.JPG/960px-BMW_Z8_%282009-05-20%29.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/BMW_Z8%2C_Motortreff_Bella_Italia_2024%2C_Munich_%28P1190319-Pano%29.jpg/960px-BMW_Z8%2C_Motortreff_Bella_Italia_2024%2C_Munich_%28P1190319-Pano%29.jpg"
    ],
    "rating": 4.99,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 51,
    "brand": "Mercedes-Benz",
    "model": "A 250 4MATIC (W177)",
    "year": 2024,
    "price": 40232,
    "originalPrice": 42800,
    "color": "White",
    "engine": "2.0L I4 Turbo Mild Hybrid",
    "horsepower": 221,
    "fuelType": "Hybrid",
    "transmission": "8G-DCT",
    "topSpeed": 250,
    "acceleration": 6.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/MERCEDES-BENZ_A-CLASS_%28W177%29_China.jpg/960px-MERCEDES-BENZ_A-CLASS_%28W177%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/MERCEDES-BENZ_A-CLASS_%28W177%29_China_%282%29.jpg/960px-MERCEDES-BENZ_A-CLASS_%28W177%29_China_%282%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/02/Mercedes-Benz_A-Class_timeline.jpg"
    ],
    "rating": 4.7,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 6
  },
  {
    "id": 52,
    "brand": "Mercedes-Benz",
    "model": "AMG A 45 S 4MATIC+",
    "year": 2025,
    "price": 72500,
    "originalPrice": 72500,
    "color": "Yellow",
    "engine": "2.0L I4 Handcrafted Turbo",
    "horsepower": 416,
    "fuelType": "Petrol",
    "transmission": "8G-DCT AMG Speedshift",
    "topSpeed": 270,
    "acceleration": 3.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Mercedes-AMG_A45_S_4MATIC%2B_%28W177%29_rear.jpg/960px-Mercedes-AMG_A45_S_4MATIC%2B_%28W177%29_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Mercedes-AMG_A45_S_4MATIC%2B_%28W177%29_front.jpg/960px-Mercedes-AMG_A45_S_4MATIC%2B_%28W177%29_front.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mercedes-Amg_A45_S_%28W177%29_black_%282%29.jpg/960px-Mercedes-Amg_A45_S_%28W177%29_black_%282%29.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 0
  },
  {
    "id": 53,
    "brand": "Mercedes-Benz",
    "model": "CLA 250 Coupe (C118)",
    "year": 2025,
    "price": 43225,
    "originalPrice": 45500,
    "color": "Black",
    "engine": "2.0L I4 Turbo Mild Hybrid",
    "horsepower": 221,
    "fuelType": "Hybrid",
    "transmission": "8G-DCT",
    "topSpeed": 240,
    "acceleration": 6.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1741.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1741.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1736.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1736.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_IMG_8063.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_IMG_8063.jpg"
    ],
    "rating": 4.75,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 5
  },
  {
    "id": 54,
    "brand": "Mercedes-Benz",
    "model": "AMG CLA 45 S 4MATIC+",
    "year": 2025,
    "price": 67800,
    "originalPrice": 67800,
    "color": "Gray",
    "engine": "2.0L I4 Handcrafted Turbo",
    "horsepower": 416,
    "fuelType": "Petrol",
    "transmission": "8G-DCT AMG Speedshift",
    "topSpeed": 270,
    "acceleration": 4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1741.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1741.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1736.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_1X7A1736.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_IMG_8063.jpg/960px-Mercedes-AMG_CLA_45_S_4MATIC%2B_%28C118%29_IMG_8063.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 55,
    "brand": "Mercedes-Benz",
    "model": "C 300 4MATIC (W206)",
    "year": 2025,
    "price": 47616,
    "originalPrice": 49600,
    "color": "Silver",
    "engine": "2.0L I4 Turbo Mild Hybrid",
    "horsepower": 255,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/MERCEDES-BENZ_C-CLASS_LWB_%28V206%29_China.jpg/960px-MERCEDES-BENZ_C-CLASS_LWB_%28V206%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/MERCEDES-BENZ_C-CLASS_LWB_%28W206%29_China_%2817%29.jpg/960px-MERCEDES-BENZ_C-CLASS_LWB_%28W206%29_China_%2817%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/MERCEDES-BENZ_C-CLASS_LWB_%28V206%29_China_%282%29.jpg/960px-MERCEDES-BENZ_C-CLASS_LWB_%28V206%29_China_%282%29.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 56,
    "brand": "Mercedes-Benz",
    "model": "AMG C 43 4MATIC (W206)",
    "year": 2025,
    "price": 62900,
    "originalPrice": 62900,
    "color": "Blue",
    "engine": "2.0L I4 Electric Turbo",
    "horsepower": 416,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 250,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Mercedes-AMG_C43_4MATIC%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1093%29.jpg/960px-Mercedes-AMG_C43_4MATIC%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1093%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/20_Mercedes-AMG_C43_4Matic.jpg/960px-20_Mercedes-AMG_C43_4Matic.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Mercedes-AMG_C43_%28W205%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_C43_%28W205%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 57,
    "brand": "Mercedes-Benz",
    "model": "AMG C 63 S E Performance",
    "year": 2025,
    "price": 81748,
    "originalPrice": 86050,
    "color": "Gray",
    "engine": "2.0L I4 Plug-in Hybrid",
    "horsepower": 671,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 280,
    "acceleration": 3.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2023_Mercedes-AMG_C63_%28W206%29.jpg/960px-2023_Mercedes-AMG_C63_%28W206%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Mercedes-AMG_C63_S_E_PERFORMANCE_%28W206%29_rear.jpg/960px-Mercedes-AMG_C63_S_E_PERFORMANCE_%28W206%29_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Mercedes-AMG_C63_S_E_Performance_%28W206%29_rear.jpg/960px-Mercedes-AMG_C63_S_E_Performance_%28W206%29_rear.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 5
  },
  {
    "id": 58,
    "brand": "Mercedes-Benz",
    "model": "E 350 4MATIC (W214)",
    "year": 2025,
    "price": 63400,
    "originalPrice": 63400,
    "color": "Black",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 255,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 240,
    "acceleration": 6.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Mercedes-Benz_W214_1X7A1841.jpg/960px-Mercedes-Benz_W214_1X7A1841.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/MERCEDES-BENZ_E_CLASS_%28W214%29_China_%284%29.jpg/960px-MERCEDES-BENZ_E_CLASS_%28W214%29_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MERCEDES-BENZ_E_CLASS_%28W214%29_China_%286%29.jpg/960px-MERCEDES-BENZ_E_CLASS_%28W214%29_China_%286%29.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 59,
    "brand": "Mercedes-Benz",
    "model": "E 450 4MATIC (W214)",
    "year": 2025,
    "price": 70900,
    "originalPrice": 70900,
    "color": "Silver",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/MERCEDES-BENZ_E-CLASS_%28W213%29_China.jpg/960px-MERCEDES-BENZ_E-CLASS_%28W213%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/MERCEDES-BENZ_E-CLASS_%28W213%29_China_%283%29.jpg/960px-MERCEDES-BENZ_E-CLASS_%28W213%29_China_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/MERCEDES-BENZ_E-CLASS_%28W213%29_China_%284%29.jpg/960px-MERCEDES-BENZ_E-CLASS_%28W213%29_China_%284%29.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 60,
    "brand": "Mercedes-Benz",
    "model": "AMG E 53 Hybrid 4MATIC+",
    "year": 2025,
    "price": 89500,
    "originalPrice": 89500,
    "color": "White",
    "engine": "3.0L I6 Plug-in Hybrid",
    "horsepower": 577,
    "fuelType": "Hybrid",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 280,
    "acceleration": 3.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Mercedes-AMG_E53_%28W213%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_E53_%28W213%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Mercedes-AMG_E53_%28W214%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_E53_%28W214%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Mercedes-AMG_E53_Coupe_%28C238%29_Miami_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_E53_Coupe_%28C238%29_Miami_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 61,
    "brand": "Mercedes-Benz",
    "model": "AMG E 63 S 4MATIC+ (W213)",
    "year": 2023,
    "price": 113925,
    "originalPrice": 122500,
    "color": "Gray",
    "engine": "4.0L V8 Biturbo",
    "horsepower": 603,
    "fuelType": "Petrol",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 300,
    "acceleration": 3.3,
    "mileage": 6200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg/960px-Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Mercedes-AMG_E63_S_%28W213%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 7
  },
  {
    "id": 62,
    "brand": "Mercedes-Benz",
    "model": "S 500 4MATIC (W223)",
    "year": 2025,
    "price": 118900,
    "originalPrice": 118900,
    "color": "Black",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 442,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_W223_IAA_2021_1X7A0206.jpg/960px-Mercedes-Benz_W223_IAA_2021_1X7A0206.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/MERCEDES-BENZ_S-CLASS_%28W223%29_China_%2825%29.jpg/960px-MERCEDES-BENZ_S-CLASS_%28W223%29_China_%2825%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/MERCEDES-BENZ_S-CLASS_%28W223%29_China_%2828%29.jpg/960px-MERCEDES-BENZ_S-CLASS_%28W223%29_China_%2828%29.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 63,
    "brand": "Mercedes-Benz",
    "model": "S 580 4MATIC (W223)",
    "year": 2025,
    "price": 124896,
    "originalPrice": 130100,
    "color": "Silver",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 496,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg/960px-Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-Benz_S580_%28W223%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 64,
    "brand": "Mercedes-Benz",
    "model": "Maybach S 580 4MATIC",
    "year": 2025,
    "price": 203500,
    "originalPrice": 203500,
    "color": "Black",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 496,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Mercedes-Maybach_S580_Rear_View.jpg/960px-Mercedes-Maybach_S580_Rear_View.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Mercedes-Maybach_S580_Front_View.jpg/960px-Mercedes-Maybach_S580_Front_View.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mercedes-Maybach_S580_%28Z223%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-Maybach_S580_%28Z223%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.98,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 65,
    "brand": "Mercedes-Benz",
    "model": "Maybach S 680 4MATIC",
    "year": 2025,
    "price": 241000,
    "originalPrice": 241000,
    "color": "Silver",
    "engine": "6.0L V12 Biturbo",
    "horsepower": 621,
    "fuelType": "Petrol",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Mercedes-Maybach_S680_%28Z223%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-Maybach_S680_%28Z223%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Mercedes-Maybach_S680_%28Z223%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Mercedes-Maybach_S680_%28Z223%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/2019_Mercedes_Maybach_S680_First_Class_4MATIC_Auto.jpg/960px-2019_Mercedes_Maybach_S680_First_Class_4MATIC_Auto.jpg"
    ],
    "rating": 4.99,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 66,
    "brand": "Mercedes-Benz",
    "model": "AMG S 63 E Performance",
    "year": 2025,
    "price": 187500,
    "originalPrice": 187500,
    "color": "Gray",
    "engine": "4.0L V8 Plug-in Hybrid",
    "horsepower": 791,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 290,
    "acceleration": 3.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/2019_Mercedes_S63_AMG_Auto.jpg/960px-2019_Mercedes_S63_AMG_Auto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2016_Mercedes_S63_AMG_Auto_Brabus_Pack.jpg/960px-2016_Mercedes_S63_AMG_Auto_Brabus_Pack.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/2016_Mercedes_S63_AMG_Auto_Brabus_Pack_1.jpg/960px-2016_Mercedes_S63_AMG_Auto_Brabus_Pack_1.jpg"
    ],
    "rating": 4.98,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 67,
    "brand": "Mercedes-Benz",
    "model": "CLS 450 4MATIC (C257)",
    "year": 2023,
    "price": 72345,
    "originalPrice": 79500,
    "color": "Blue",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 362,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.6,
    "mileage": 5400,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/MERCEDES-BENZ_CLS-CLASS_%28C257%29_China.jpg/960px-MERCEDES-BENZ_CLS-CLASS_%28C257%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/MERCEDES-BENZ_CLS-CLASS_%28C257%29_China_%284%29.jpg/960px-MERCEDES-BENZ_CLS-CLASS_%28C257%29_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/MERCEDES-BENZ_CLS-CLASS_%28C257%29_China_%285%29.jpg/960px-MERCEDES-BENZ_CLS-CLASS_%28C257%29_China_%285%29.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 9
  },
  {
    "id": 68,
    "brand": "Mercedes-Benz",
    "model": "AMG GT 43 4-Door Coupe",
    "year": 2024,
    "price": 93906,
    "originalPrice": 99900,
    "color": "White",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 362,
    "fuelType": "Hybrid",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 270,
    "acceleration": 4.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mercedes-AMG_GT_4_door%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1273%29.jpg/960px-Mercedes-AMG_GT_4_door%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1273%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/MERCEDES-AMG_GT_4_DOOR_%28X290%29_China.jpg/960px-MERCEDES-AMG_GT_4_DOOR_%28X290%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/MERCEDES-AMG_GT_4_DOOR_%28X290%29_China_%282%29.jpg/960px-MERCEDES-AMG_GT_4_DOOR_%28X290%29_China_%282%29.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 6
  },
  {
    "id": 69,
    "brand": "Mercedes-Benz",
    "model": "AMG GT 63 S E Performance",
    "year": 2025,
    "price": 196900,
    "originalPrice": 196900,
    "color": "Black",
    "engine": "4.0L V8 Plug-in Hybrid",
    "horsepower": 831,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 316,
    "acceleration": 2.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Mercedes-AMG_GT_63_S_%28Facelift%29_1X7A7353.jpg/960px-Mercedes-AMG_GT_63_S_%28Facelift%29_1X7A7353.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Mercedes-AMG_GT_63_S_E_Performance_IMG_8220.jpg/960px-Mercedes-AMG_GT_63_S_E_Performance_IMG_8220.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Mercedes-AMG_GT_63_S_E_Performance_IMG_0296.jpg/960px-Mercedes-AMG_GT_63_S_E_Performance_IMG_0296.jpg"
    ],
    "rating": 4.99,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 70,
    "brand": "Mercedes-Benz",
    "model": "AMG GT 63 Coupe (C192)",
    "year": 2025,
    "price": 177050,
    "originalPrice": 177050,
    "color": "Yellow",
    "engine": "4.0L V8 Biturbo",
    "horsepower": 577,
    "fuelType": "Petrol",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 315,
    "acceleration": 3.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Mercedes-AMG_GT_43_%28C192%29_IMG_2893.jpg/960px-Mercedes-AMG_GT_43_%28C192%29_IMG_2893.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Mercedes-AMG_GT_63_Pro_%28C192%29_IAA_2025_DSC_2092.jpg/960px-Mercedes-AMG_GT_63_Pro_%28C192%29_IAA_2025_DSC_2092.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Mercedes-AMG_C192_1X7A0832.jpg/960px-Mercedes-AMG_C192_1X7A0832.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 71,
    "brand": "Mercedes-Benz",
    "model": "AMG GT Black Series",
    "year": 2022,
    "price": 395000,
    "originalPrice": 395000,
    "color": "Orange",
    "engine": "4.0L V8 Flat-Plane Biturbo",
    "horsepower": 720,
    "fuelType": "Petrol",
    "transmission": "7-Speed DCT",
    "topSpeed": 325,
    "acceleration": 3.1,
    "mileage": 1800,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mercedes-AMG_GT_Black_Series_IMG_0324.jpg/960px-Mercedes-AMG_GT_Black_Series_IMG_0324.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Mercedes-AMG_GT_Black_Series_IMG_0331.jpg/960px-Mercedes-AMG_GT_Black_Series_IMG_0331.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Mercedes-AMG_GT_Black_Series_Classic-Gala_2025_DSC_0767.jpg/960px-Mercedes-AMG_GT_Black_Series_Classic-Gala_2025_DSC_0767.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 72,
    "brand": "Mercedes-Benz",
    "model": "AMG SL 55 4MATIC+ (R232)",
    "year": 2024,
    "price": 137418,
    "originalPrice": 144650,
    "color": "Red",
    "engine": "4.0L V8 Biturbo",
    "horsepower": 469,
    "fuelType": "Petrol",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 295,
    "acceleration": 3.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Mercedes-AMG_SL_63_%28R232%29_IMG_0213.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_IMG_0213.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Mercedes-AMG_SL_63_%28R232%29_IMG_1271.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_IMG_1271.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 5
  },
  {
    "id": 73,
    "brand": "Mercedes-Benz",
    "model": "AMG SL 63 4MATIC+",
    "year": 2025,
    "price": 187150,
    "originalPrice": 187150,
    "color": "Blue",
    "engine": "4.0L V8 Biturbo",
    "horsepower": 577,
    "fuelType": "Petrol",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 315,
    "acceleration": 3.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Mercedes-AMG_SL_63_%28R232%29_IMG_0213.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_IMG_0213.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Mercedes-AMG_SL_63_%28R232%29_IMG_1271.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_IMG_1271.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 74,
    "brand": "Mercedes-Benz",
    "model": "GLA 250 4MATIC (H247)",
    "year": 2025,
    "price": 42300,
    "originalPrice": 45000,
    "color": "White",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 221,
    "fuelType": "Hybrid",
    "transmission": "8G-DCT",
    "topSpeed": 240,
    "acceleration": 6.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5827.jpg/960px-Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5827.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5829.jpg/960px-Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5829.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Mercedes-AMG_GLA_35_4MATIC_%28H247%29_Auto_Zuerich_2021_IMG_0269.jpg/960px-Mercedes-AMG_GLA_35_4MATIC_%28H247%29_Auto_Zuerich_2021_IMG_0269.jpg"
    ],
    "rating": 4.7,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 75,
    "brand": "Mercedes-Benz",
    "model": "AMG GLA 45 S 4MATIC+",
    "year": 2024,
    "price": 62225,
    "originalPrice": 65500,
    "color": "Gray",
    "engine": "2.0L I4 Handcrafted Turbo",
    "horsepower": 416,
    "fuelType": "Petrol",
    "transmission": "8G-DCT AMG Speedshift",
    "topSpeed": 270,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5827.jpg/960px-Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5827.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5829.jpg/960px-Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_1X7A5829.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/MERCEDES-AMG_GLA_45_S_4MATIC%2B_%28H247%29_China.jpg/960px-MERCEDES-AMG_GLA_45_S_4MATIC%2B_%28H247%29_China.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 76,
    "brand": "Mercedes-Benz",
    "model": "GLB 250 4MATIC (X247)",
    "year": 2025,
    "price": 47800,
    "originalPrice": 47800,
    "color": "Silver",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 221,
    "fuelType": "Hybrid",
    "transmission": "8G-DCT",
    "topSpeed": 236,
    "acceleration": 6.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_IMG_9649.jpg/960px-Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_IMG_9649.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_IMG_9652.jpg/960px-Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_IMG_9652.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_DSC_0680.jpg/960px-Mercedes-AMG_GLB_35_4MATIC_%28X247%29_%282023%29_DSC_0680.jpg"
    ],
    "rating": 4.72,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 77,
    "brand": "Mercedes-Benz",
    "model": "GLC 300 4MATIC (X254)",
    "year": 2025,
    "price": 49200,
    "originalPrice": 51250,
    "color": "Black",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 255,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 240,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Mercedes-AMG_GLC_63_%28X254%29_IMG_0288.jpg/960px-Mercedes-AMG_GLC_63_%28X254%29_IMG_0288.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Mercedes-AMG_GLC_63_%28X254%29_IMG_0279.jpg/960px-Mercedes-AMG_GLC_63_%28X254%29_IMG_0279.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Mercedes-AMG_X254_43_IMG_9851.jpg/960px-Mercedes-AMG_X254_43_IMG_9851.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 78,
    "brand": "Mercedes-Benz",
    "model": "AMG GLC 43 Coupe",
    "year": 2025,
    "price": 68200,
    "originalPrice": 68200,
    "color": "Gray",
    "engine": "2.0L I4 Electric Turbo",
    "horsepower": 416,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Mercedes-AMG_X254_43_IMG_9837.jpg/960px-Mercedes-AMG_X254_43_IMG_9837.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Mercedes-AMG_X254_43_IMG_9851.jpg/960px-Mercedes-AMG_X254_43_IMG_9851.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Mercedes-AMG_GLC_43_%28X253%29_at_IAA_2019_IMG_0383.jpg/960px-Mercedes-AMG_GLC_43_%28X253%29_at_IAA_2019_IMG_0383.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 79,
    "brand": "Mercedes-Benz",
    "model": "AMG GLC 63 S E Performance",
    "year": 2025,
    "price": 87500,
    "originalPrice": 87500,
    "color": "Blue",
    "engine": "2.0L I4 Plug-in Hybrid",
    "horsepower": 671,
    "fuelType": "Hybrid",
    "transmission": "9G-MCT AMG Speedshift",
    "topSpeed": 275,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Mercedes-AMG_GLC_63_%28X254%29_IMG_0288.jpg/960px-Mercedes-AMG_GLC_63_%28X254%29_IMG_0288.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Mercedes-AMG_GLC_63_%28C254%29_IMG_0178.jpg/960px-Mercedes-AMG_GLC_63_%28C254%29_IMG_0178.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Mercedes-AMG_GLC_63_%28C254%29_DSC_8448.jpg/960px-Mercedes-AMG_GLC_63_%28C254%29_DSC_8448.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 80,
    "brand": "Mercedes-Benz",
    "model": "GLE 450 4MATIC (V167)",
    "year": 2025,
    "price": 68875,
    "originalPrice": 72500,
    "color": "White",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 5.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853327035420%29.jpg/960px-Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853327035420%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853325763767%29.jpg/960px-Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853325763767%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853326074257%29.jpg/960px-Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853326074257%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 81,
    "brand": "Mercedes-Benz",
    "model": "GLE 580 4MATIC",
    "year": 2025,
    "price": 90200,
    "originalPrice": 90200,
    "color": "Black",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 510,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/MERCEDES-BENZ_GLE_COUPE_%28C167%29_China.jpg/960px-MERCEDES-BENZ_GLE_COUPE_%28C167%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/MERCEDES-BENZ_GLE_COUPE_%28C167%29_China_%284%29.jpg/960px-MERCEDES-BENZ_GLE_COUPE_%28C167%29_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/MERCEDES-BENZ_GLE_COUPE_%28C167%29_China_%283%29.jpg/960px-MERCEDES-BENZ_GLE_COUPE_%28C167%29_China_%283%29.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 82,
    "brand": "Mercedes-Benz",
    "model": "AMG GLE 63 S Coupe",
    "year": 2025,
    "price": 126528,
    "originalPrice": 131800,
    "color": "Gray",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 603,
    "fuelType": "Hybrid",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 280,
    "acceleration": 3.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Mercedes-AMG_GLE_63_S_4MATIC_IMG_1288.jpg/960px-Mercedes-AMG_GLE_63_S_4MATIC_IMG_1288.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Mercedes-AMG_GLE_63_S_4MATIC_Coupe_IMG_5886.jpg/960px-Mercedes-AMG_GLE_63_S_4MATIC_Coupe_IMG_5886.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2023_Mercedes-AMG_GLE_63_S_4MATIC_IMG_9842.jpg/960px-2023_Mercedes-AMG_GLE_63_S_4MATIC_IMG_9842.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 83,
    "brand": "Mercedes-Benz",
    "model": "GLS 450 4MATIC (X167)",
    "year": 2025,
    "price": 89200,
    "originalPrice": 89200,
    "color": "Silver",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 375,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 5.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/IAA_Summit_2023%2C_Munich_%28P1120238%29.jpg/960px-IAA_Summit_2023%2C_Munich_%28P1120238%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/MERCEDES-BENZ_GLS_%28X167%29_China_%286%29.jpg/960px-MERCEDES-BENZ_GLS_%28X167%29_China_%286%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/MERCEDES-BENZ_GLS_%28X167%29_China.jpg/960px-MERCEDES-BENZ_GLS_%28X167%29_China.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 84,
    "brand": "Mercedes-Benz",
    "model": "GLS 580 4MATIC",
    "year": 2025,
    "price": 114800,
    "originalPrice": 114800,
    "color": "Black",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 510,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%283%29.jpg/960px-Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%2812%29.jpg/960px-Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%2812%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%287%29.jpg/960px-Mercedes-Benz_X167_FL_GLS_580_4MATIC_AMG_Line_Obsidian_Black_%287%29.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 85,
    "brand": "Mercedes-Benz",
    "model": "Maybach GLS 600 4MATIC",
    "year": 2025,
    "price": 178450,
    "originalPrice": 178450,
    "color": "Red",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 550,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 250,
    "acceleration": 4.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Mercedes-Maybach_GLS_600.jpg/960px-Mercedes-Maybach_GLS_600.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Mercedes_Maybach_GLS_600.jpg/960px-Mercedes_Maybach_GLS_600.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/2024_Mercedes-Maybach_GLS_600_SUV.png/960px-2024_Mercedes-Maybach_GLS_600_SUV.png"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 86,
    "brand": "Mercedes-Benz",
    "model": "AMG GLS 63 4MATIC+",
    "year": 2025,
    "price": 142025,
    "originalPrice": 149500,
    "color": "Gray",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 603,
    "fuelType": "Hybrid",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 280,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/MERCEDES-AMG_GLS_63_4MATIC%2B_%28X167%29_China.jpg/960px-MERCEDES-AMG_GLS_63_4MATIC%2B_%28X167%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Mercedes-AMG_GLS_63_4MATIC%2B_%28X167%29.jpg/960px-Mercedes-AMG_GLS_63_4MATIC%2B_%28X167%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Mercedes-AMG_GLS_63_4MATIC%2B_%28X167%29_front.jpg/960px-Mercedes-AMG_GLS_63_4MATIC%2B_%28X167%29_front.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 87,
    "brand": "Mercedes-Benz",
    "model": "G 550 (W465)",
    "year": 2025,
    "price": 148250,
    "originalPrice": 148250,
    "color": "Green",
    "engine": "3.0L I6 Mild Hybrid",
    "horsepower": 443,
    "fuelType": "Hybrid",
    "transmission": "9G-Tronic",
    "topSpeed": 210,
    "acceleration": 5.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Mercedes-Benz_G_350d_Genf_2019_1Y7A5114.jpg/960px-Mercedes-Benz_G_350d_Genf_2019_1Y7A5114.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/MERCEDES-BENZ_G-CLASS_%28W463%29_China_%282%29.jpg/960px-MERCEDES-BENZ_G-CLASS_%28W463%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/MERCEDES-BENZ_G-CLASS_%28W463%29_China.jpg/960px-MERCEDES-BENZ_G-CLASS_%28W463%29_China.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 88,
    "brand": "Mercedes-Benz",
    "model": "G 580 with EQ Technology",
    "year": 2025,
    "price": 161500,
    "originalPrice": 161500,
    "color": "Blue",
    "engine": "Quad Electric Motors",
    "horsepower": 579,
    "fuelType": "Electric",
    "transmission": "2-Speed EV",
    "topSpeed": 180,
    "acceleration": 4.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Mercedes-Benz_G_580_with_EQ_Technology_DSC_8256.jpg/960px-Mercedes-Benz_G_580_with_EQ_Technology_DSC_8256.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Mercedes-Benz_G_580_with_EQ_Technology_DSC_8257.jpg/960px-Mercedes-Benz_G_580_with_EQ_Technology_DSC_8257.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Mercedes-Benz_G_580_with_EQ_Technology_DSC_8924.jpg/960px-Mercedes-Benz_G_580_with_EQ_Technology_DSC_8924.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 89,
    "brand": "Mercedes-Benz",
    "model": "AMG G 63",
    "year": 2025,
    "price": 186100,
    "originalPrice": 186100,
    "color": "Black",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 577,
    "fuelType": "Hybrid",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 220,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Mercedes-AMG_G_63_%282018%29_IMG_4370.jpg/960px-Mercedes-AMG_G_63_%282018%29_IMG_4370.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mercedes-AMG_G_63_4x4%C2%B2_1X7A7350.jpg/960px-Mercedes-AMG_G_63_4x4%C2%B2_1X7A7350.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Mercedes-AMG_G_63_%282024%E2%80%93%29_DSC_0681.jpg/960px-Mercedes-AMG_G_63_%282024%E2%80%93%29_DSC_0681.jpg"
    ],
    "rating": 4.99,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 90,
    "brand": "Mercedes-Benz",
    "model": "AMG G 63 4x4 Squared",
    "year": 2024,
    "price": 349000,
    "originalPrice": 349000,
    "color": "Green",
    "engine": "4.0L V8 Biturbo",
    "horsepower": 577,
    "fuelType": "Petrol",
    "transmission": "9G-TCT AMG Speedshift",
    "topSpeed": 210,
    "acceleration": 4.9,
    "mileage": 500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mercedes-AMG_G_63_4x4%C2%B2_1X7A7350.jpg/960px-Mercedes-AMG_G_63_4x4%C2%B2_1X7A7350.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mercedes-AMG_G_63_4x4%C2%B2_1X7A7343.jpg/960px-Mercedes-AMG_G_63_4x4%C2%B2_1X7A7343.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Mercedes-AMG_G_63_4x4%C2%B2_1X7A7344.jpg/960px-Mercedes-AMG_G_63_4x4%C2%B2_1X7A7344.jpg"
    ],
    "rating": 4.99,
    "inStock": "Limited",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 91,
    "brand": "Mercedes-Benz",
    "model": "EQA 350 4MATIC",
    "year": 2024,
    "price": 51750,
    "originalPrice": 57500,
    "color": "White",
    "engine": "Dual Electric Motors",
    "horsepower": 288,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Mercedes-Benz_Concept_EQA%2C_IAA_2017%2C_Frankfurt_%281Y7A2961%29.jpg/960px-Mercedes-Benz_Concept_EQA%2C_IAA_2017%2C_Frankfurt_%281Y7A2961%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Mercedes-Benz_EQ_A%2C_IAA_2017%2C_Frankfurt_%281Y7A2973%29.jpg/960px-Mercedes-Benz_EQ_A%2C_IAA_2017%2C_Frankfurt_%281Y7A2973%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Mercedes-Benz_H243_1X7A0092.jpg/960px-Mercedes-Benz_H243_1X7A0092.jpg"
    ],
    "rating": 4.72,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 10
  },
  {
    "id": 92,
    "brand": "Mercedes-Benz",
    "model": "EQB 350 4MATIC",
    "year": 2025,
    "price": 55982,
    "originalPrice": 60850,
    "color": "Silver",
    "engine": "Dual Electric Motors",
    "horsepower": 288,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/MERCEDES-EQ_EQB_China.jpg/960px-MERCEDES-EQ_EQB_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/MERCEDES-EQ_EQB_China_%284%29.jpg/960px-MERCEDES-EQ_EQB_China_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/MERCEDES-EQ_EQB_China_%283%29.jpg/960px-MERCEDES-EQ_EQB_China_%283%29.jpg"
    ],
    "rating": 4.75,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 8
  },
  {
    "id": 93,
    "brand": "Mercedes-Benz",
    "model": "EQE 350+ Sedan",
    "year": 2025,
    "price": 70727,
    "originalPrice": 76050,
    "color": "Gray",
    "engine": "Rear Electric Motor",
    "horsepower": 288,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 6.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg/960px-Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Mercedes-AMG_EQE_43_%28V295%29_1X7A6059.jpg/960px-Mercedes-AMG_EQE_43_%28V295%29_1X7A6059.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Mercedes-AMG_EQE_53_%28V295%29_1X7A7355.jpg/960px-Mercedes-AMG_EQE_53_%28V295%29_1X7A7355.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 7
  },
  {
    "id": 94,
    "brand": "Mercedes-Benz",
    "model": "AMG EQE 4MATIC+ Sedan",
    "year": 2025,
    "price": 102648,
    "originalPrice": 108050,
    "color": "Black",
    "engine": "Dual Electric Motors",
    "horsepower": 617,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 240,
    "acceleration": 3.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg/960px-Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Mercedes-AMG_EQE_43_%28V295%29_1X7A6059.jpg/960px-Mercedes-AMG_EQE_43_%28V295%29_1X7A6059.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Mercedes-AMG_EQE_53_%28V295%29_1X7A7355.jpg/960px-Mercedes-AMG_EQE_53_%28V295%29_1X7A7355.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 5
  },
  {
    "id": 95,
    "brand": "Mercedes-Benz",
    "model": "EQE 500 4MATIC SUV",
    "year": 2025,
    "price": 84130,
    "originalPrice": 89500,
    "color": "Blue",
    "engine": "Dual Electric Motors",
    "horsepower": 402,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Mercedes-AMG_EQE_SUV_43_%28X294%29_IAA_2023_1X7A0449.jpg/960px-Mercedes-AMG_EQE_SUV_43_%28X294%29_IAA_2023_1X7A0449.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Mercedes-Benz_X294_IMG_8675.jpg/960px-Mercedes-Benz_X294_IMG_8675.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Mercedes-Benz_X294_IMG_8672.jpg/960px-Mercedes-Benz_X294_IMG_8672.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 6
  },
  {
    "id": 96,
    "brand": "Mercedes-Benz",
    "model": "EQS 580 4MATIC Sedan",
    "year": 2025,
    "price": 118220,
    "originalPrice": 128500,
    "color": "Silver",
    "engine": "Dual Electric Motors",
    "horsepower": 536,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Mercedes-Benz_Vision_EQS_at_IAA_2019_IMG_0753.jpg/960px-Mercedes-Benz_Vision_EQS_at_IAA_2019_IMG_0753.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Mercedes-Benz_EQS_450%2B%2C_IAA_Open_Space_2023%2C_Munich_%28P1120197%29.jpg/960px-Mercedes-Benz_EQS_450%2B%2C_IAA_Open_Space_2023%2C_Munich_%28P1120197%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Mercedes-Benz_EQS_450%2B._IAA_2021%2C_Munich_%28IAA10172%29.jpg/960px-Mercedes-Benz_EQS_450%2B._IAA_2021%2C_Munich_%28IAA10172%29.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 8
  },
  {
    "id": 97,
    "brand": "Mercedes-Benz",
    "model": "EQS 580 4MATIC SUV",
    "year": 2025,
    "price": 121401,
    "originalPrice": 129150,
    "color": "White",
    "engine": "Dual Electric Motors",
    "horsepower": 536,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Mercedes-Benz_X296_1X7A1725.jpg/960px-Mercedes-Benz_X296_1X7A1725.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Mercedes-Benz_X296_1X7A1722.jpg/960px-Mercedes-Benz_X296_1X7A1722.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Mercedes-Benz_X296_1X7A6215.jpg/960px-Mercedes-Benz_X296_1X7A6215.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 6
  },
  {
    "id": 98,
    "brand": "Mercedes-Benz",
    "model": "AMG EQS 53 4MATIC+",
    "year": 2025,
    "price": 148700,
    "originalPrice": 148700,
    "color": "Black",
    "engine": "Dual Electric Motors",
    "horsepower": 649,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 250,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/2024_Mercedes-Benz_EQS_450%2B_AMG_Dynamic.jpg/960px-2024_Mercedes-Benz_EQS_450%2B_AMG_Dynamic.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mercedes-AMG_EQS_53_4MATIC%2B_%28V297%29_rear.jpg/960px-Mercedes-AMG_EQS_53_4MATIC%2B_%28V297%29_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Mercedes-AMG_EQS_53_4MATIC%2B_%28V297%29_front.jpg/960px-Mercedes-AMG_EQS_53_4MATIC%2B_%28V297%29_front.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 99,
    "brand": "Mercedes-Benz",
    "model": "Maybach EQS 680 SUV",
    "year": 2025,
    "price": 181050,
    "originalPrice": 181050,
    "color": "Gold",
    "engine": "Dual Electric Motors",
    "horsepower": 649,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Mercedes-Benz_X296_1X7A6215.jpg/960px-Mercedes-Benz_X296_1X7A6215.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Mercedes-Maybach_EQS_680_left_rear_view.jpg/960px-Mercedes-Maybach_EQS_680_left_rear_view.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Mercedes-Maybach_EQS_SUV_002.jpg/960px-Mercedes-Maybach_EQS_SUV_002.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 100,
    "brand": "Mercedes-Benz",
    "model": "SLS AMG Gullwing",
    "year": 2014,
    "price": 245000,
    "originalPrice": 245000,
    "color": "Silver",
    "engine": "6.2L V8 Naturally Aspirated",
    "horsepower": 563,
    "fuelType": "Petrol",
    "transmission": "7-Speed DCT",
    "topSpeed": 317,
    "acceleration": 3.7,
    "mileage": 16500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/SLS_AMG_Roadster.jpg/960px-SLS_AMG_Roadster.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Mercedes-Benz_SLS_AMG_%28C_197%29_%E2%80%93_Frontansicht_ge%C3%B6ffnet%2C_10._August_2011%2C_D%C3%BCsseldorf.jpg/960px-Mercedes-Benz_SLS_AMG_%28C_197%29_%E2%80%93_Frontansicht_ge%C3%B6ffnet%2C_10._August_2011%2C_D%C3%BCsseldorf.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Mercedes-Benz_SLS_AMG_Roadster%2C_IAA_2011%2C_Frankfurt_am_Main_%28DSC03249%29.jpg/960px-Mercedes-Benz_SLS_AMG_Roadster%2C_IAA_2011%2C_Frankfurt_am_Main_%28DSC03249%29.jpg"
    ],
    "rating": 4.99,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 101,
    "brand": "Audi",
    "model": "A1 Sportback 40 TFSI",
    "year": 2024,
    "price": 31740,
    "originalPrice": 34500,
    "color": "Yellow",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 204,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 235,
    "acceleration": 6.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/2018_Audi_A1_S_Line_30_TFSi_S-A_1.0.jpg/960px-2018_Audi_A1_S_Line_30_TFSi_S-A_1.0.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Audi%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1754%29.jpg/960px-Audi%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1754%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2024_Audi_A1_Madeira_AR13ZC.jpg/960px-2024_Audi_A1_Madeira_AR13ZC.jpg"
    ],
    "rating": 4.68,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 8
  },
  {
    "id": 102,
    "brand": "Audi",
    "model": "S1 Quattro",
    "year": 2018,
    "price": 28710,
    "originalPrice": 31900,
    "color": "Blue",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 250,
    "acceleration": 5.8,
    "mileage": 34000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Audi_S1%2C_Ostend%2C_Frankfurt_am_Main_%28P1032659%29.jpg/960px-Audi_S1%2C_Ostend%2C_Frankfurt_am_Main_%28P1032659%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Audi_S1_Sportback_IMG_3210.jpg/960px-Audi_S1_Sportback_IMG_3210.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Audi_S1_e-tron_Hoonigan_DSC_8295.jpg/960px-Audi_S1_e-tron_Hoonigan_DSC_8295.jpg"
    ],
    "rating": 4.78,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 10
  },
  {
    "id": 103,
    "brand": "Audi",
    "model": "A3 Sedan 40 TFSI Quattro",
    "year": 2025,
    "price": 36290,
    "originalPrice": 38200,
    "color": "White",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 201,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 235,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/2024_Audi_A3_8Y_Sedan_IMG_1019.jpg/960px-2024_Audi_A3_8Y_Sedan_IMG_1019.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/2024_Audi_A3_8Y_Sedan_IMG_1026.jpg/960px-2024_Audi_A3_8Y_Sedan_IMG_1026.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Audi_A3_8Y_1X7A6468.jpg/960px-Audi_A3_8Y_1X7A6468.jpg"
    ],
    "rating": 4.74,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 104,
    "brand": "Audi",
    "model": "S3 Sedan Quattro (8Y)",
    "year": 2025,
    "price": 48700,
    "originalPrice": 48700,
    "color": "Blue",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 328,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Audi_S3_8Y_Sedan_IMG_4957.jpg/960px-Audi_S3_8Y_Sedan_IMG_4957.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/2024_Audi_S3_8Y_Sedan_DSC_7356.jpg/960px-2024_Audi_S3_8Y_Sedan_DSC_7356.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/2024_Audi_S3_8Y_Sedan_DSC_7354.jpg/960px-2024_Audi_S3_8Y_Sedan_DSC_7354.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 105,
    "brand": "Audi",
    "model": "RS 3 Sedan Quattro (8Y)",
    "year": 2025,
    "price": 64600,
    "originalPrice": 64600,
    "color": "Green",
    "engine": "2.5L I5 TFSI Turbo",
    "horsepower": 394,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 290,
    "acceleration": 3.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Audi_RS3_8Y_Sedan_1X7A7298.jpg/960px-Audi_RS3_8Y_Sedan_1X7A7298.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Audi_RS3_8Y_IMG_8400.jpg/960px-Audi_RS3_8Y_IMG_8400.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Audi_RS3_8Y_Sedan_IMG_6030.jpg/960px-Audi_RS3_8Y_Sedan_IMG_6030.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 106,
    "brand": "Audi",
    "model": "A4 Sedan 45 TFSI Quattro",
    "year": 2024,
    "price": 41757,
    "originalPrice": 44900,
    "color": "Gray",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 261,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 240,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Audi_A4_B9_sedans_%28FL%29_1X7A6817.jpg/960px-Audi_A4_B9_sedans_%28FL%29_1X7A6817.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Audi_A4_B9_sedans_%28FL%29_1X7A6816.jpg/960px-Audi_A4_B9_sedans_%28FL%29_1X7A6816.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Audi_A4_B9_sedans_%28FL%29_1X7A2439.jpg/960px-Audi_A4_B9_sedans_%28FL%29_1X7A2439.jpg"
    ],
    "rating": 4.79,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 7
  },
  {
    "id": 107,
    "brand": "Audi",
    "model": "S4 Sedan Quattro (B9)",
    "year": 2024,
    "price": 53010,
    "originalPrice": 55800,
    "color": "Black",
    "engine": "3.0L V6 TFSI Turbo",
    "horsepower": 349,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Audi_S4_%28B9%29_FL_1X7A0298.jpg/960px-Audi_S4_%28B9%29_FL_1X7A0298.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Audi_S4_%28B9%29_FL_1X7A0300.jpg/960px-Audi_S4_%28B9%29_FL_1X7A0300.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Audi_S4_Avant_B9_FL_1X7A0394.jpg/960px-Audi_S4_Avant_B9_FL_1X7A0394.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 108,
    "brand": "Audi",
    "model": "RS 4 Avant Quattro (B9)",
    "year": 2024,
    "price": 96000,
    "originalPrice": 96000,
    "color": "Gray",
    "engine": "2.9L V6 Twin-Turbo",
    "horsepower": 444,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 280,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Audi_RS4_Avant_B9_%28FL%29_1X7A0349.jpg/960px-Audi_RS4_Avant_B9_%28FL%29_1X7A0349.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Audi_RS4_Avant_B9_%28FL%29_DSC_5984.jpg/960px-Audi_RS4_Avant_B9_%28FL%29_DSC_5984.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Audi_RS4_Avant_B9_%28FL%29_DSC_5983.jpg/960px-Audi_RS4_Avant_B9_%28FL%29_DSC_5983.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 109,
    "brand": "Audi",
    "model": "A5 Sportback 45 TFSI",
    "year": 2024,
    "price": 45496,
    "originalPrice": 48400,
    "color": "White",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 261,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 240,
    "acceleration": 5.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Audi_A5_Cabriolet_F5_FL_IMG_7936.jpg/960px-Audi_A5_Cabriolet_F5_FL_IMG_7936.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Audi_A5_Coupe_F5_Facelift_1X7A1780.jpg/960px-Audi_A5_Coupe_F5_Facelift_1X7A1780.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Audi_A5_Coupe_F5_Facelift_1X7A0301.jpg/960px-Audi_A5_Coupe_F5_Facelift_1X7A0301.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 6
  },
  {
    "id": 110,
    "brand": "Audi",
    "model": "S5 Coupe Quattro",
    "year": 2024,
    "price": 56145,
    "originalPrice": 59100,
    "color": "Red",
    "engine": "3.0L V6 TFSI Turbo",
    "horsepower": 349,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Audi_S5_Cabriolet_F5_Facelift_IMG_7864.jpg/960px-Audi_S5_Cabriolet_F5_Facelift_IMG_7864.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Audi_S5_Coup%C3%A9_F5_1X7A1873.jpg/960px-Audi_S5_Coup%C3%A9_F5_1X7A1873.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Audi_S5_Sportback_F5_Facelift_1X7A0810.jpg/960px-Audi_S5_Sportback_F5_Facelift_1X7A0810.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 5
  },
  {
    "id": 111,
    "brand": "Audi",
    "model": "RS 5 Sportback",
    "year": 2024,
    "price": 80900,
    "originalPrice": 80900,
    "color": "Green",
    "engine": "2.9L V6 Twin-Turbo",
    "horsepower": 444,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 280,
    "acceleration": 3.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Audi_RS5_Sportback_5F_FL_IMG_8131.jpg/960px-Audi_RS5_Sportback_5F_FL_IMG_8131.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Audi_RS5%2C_Binz_%28P1090702%29.jpg/960px-Audi_RS5%2C_Binz_%28P1090702%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Audi_RS5%2C_DRIVE%2C_Berlin_%281X7A3881%29.jpg/960px-Audi_RS5%2C_DRIVE%2C_Berlin_%281X7A3881%29.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 112,
    "brand": "Audi",
    "model": "A6 Sedan 55 TFSI Quattro",
    "year": 2025,
    "price": 61056,
    "originalPrice": 63600,
    "color": "Black",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 5.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Audi_A6_Allroad_Quattro_C8_1X7A0302.jpg/960px-Audi_A6_Allroad_Quattro_C8_1X7A0302.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Audi_A6_Allroad_Quattro_C8_1X7A0301.jpg/960px-Audi_A6_Allroad_Quattro_C8_1X7A0301.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Audi_A6_Allroad_Quattro_C8_IMG_0088.jpg/960px-Audi_A6_Allroad_Quattro_C8_IMG_0088.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 113,
    "brand": "Audi",
    "model": "A6 Allroad Quattro",
    "year": 2025,
    "price": 70500,
    "originalPrice": 70500,
    "color": "Green",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 5.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Audi_A6_Allroad_Quattro_C8_1X7A0302.jpg/960px-Audi_A6_Allroad_Quattro_C8_1X7A0302.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Audi_A6_Allroad_Quattro_C8_1X7A0301.jpg/960px-Audi_A6_Allroad_Quattro_C8_1X7A0301.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Audi_A6_Allroad_Quattro_C8_IMG_0088.jpg/960px-Audi_A6_Allroad_Quattro_C8_IMG_0088.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 114,
    "brand": "Audi",
    "model": "S6 Sedan Quattro",
    "year": 2025,
    "price": 75900,
    "originalPrice": 75900,
    "color": "Silver",
    "engine": "2.9L V6 Twin-Turbo",
    "horsepower": 444,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Audi_S6_C8_IMG_7266.jpg/960px-Audi_S6_C8_IMG_7266.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Audi_S6_Avant_C8_1X7A0304.jpg/960px-Audi_S6_Avant_C8_1X7A0304.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Audi_S6_Avant_C8_1X7A0303.jpg/960px-Audi_S6_Avant_C8_1X7A0303.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 115,
    "brand": "Audi",
    "model": "RS 6 Avant Performance",
    "year": 2025,
    "price": 126600,
    "originalPrice": 126600,
    "color": "Gray",
    "engine": "4.0L V8 Twin-Turbo",
    "horsepower": 621,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 305,
    "acceleration": 3.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Audi_RS6_Avant_C8_1X7A0305.jpg/960px-Audi_RS6_Avant_C8_1X7A0305.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Audi_RS6_Avant_C8_at_IAA_2019_IMG_0194.jpg/960px-Audi_RS6_Avant_C8_at_IAA_2019_IMG_0194.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Audi_RS6_C8_IAA_2019_JM_0588.jpg/960px-Audi_RS6_C8_IAA_2019_JM_0588.jpg"
    ],
    "rating": 4.98,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 116,
    "brand": "Audi",
    "model": "A7 Sportback 55 TFSI",
    "year": 2025,
    "price": 68400,
    "originalPrice": 72000,
    "color": "White",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Audi_A7_C8_at_IAA_2019_IMG_0794.jpg/960px-Audi_A7_C8_at_IAA_2019_IMG_0794.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Audi_A7_C8_IMG_0089.jpg/960px-Audi_A7_C8_IMG_0089.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Audi_A7_55_TFSI_quattro%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1750%29.jpg/960px-Audi_A7_55_TFSI_quattro%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1750%29.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 117,
    "brand": "Audi",
    "model": "S7 Sportback Quattro",
    "year": 2025,
    "price": 85800,
    "originalPrice": 85800,
    "color": "Black",
    "engine": "2.9L V6 Twin-Turbo",
    "horsepower": 444,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Audi_S7_C8_1X7A6224.jpg/960px-Audi_S7_C8_1X7A6224.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Audi_S7_C8_IMG_3594.jpg/960px-Audi_S7_C8_IMG_3594.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Audi_S7_C8_IMG_1984.jpg/960px-Audi_S7_C8_IMG_1984.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 118,
    "brand": "Audi",
    "model": "RS 7 Sportback Performance",
    "year": 2025,
    "price": 128600,
    "originalPrice": 128600,
    "color": "Blue",
    "engine": "4.0L V8 Twin-Turbo",
    "horsepower": 621,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 305,
    "acceleration": 3.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Audi_RS7_C8_DSC_7842.jpg/960px-Audi_RS7_C8_DSC_7842.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Audi_RS7_C8_at_IAA_2019_IMG_0310.jpg/960px-Audi_RS7_C8_at_IAA_2019_IMG_0310.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Audi_RS7_C8_IMG_2067.jpg/960px-Audi_RS7_C8_IMG_2067.jpg"
    ],
    "rating": 4.98,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 119,
    "brand": "Audi",
    "model": "A8 55 TFSI Quattro",
    "year": 2025,
    "price": 86480,
    "originalPrice": 92000,
    "color": "Silver",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Audi_A8_D5_%282021%29_1X7A6342.jpg/960px-Audi_A8_D5_%282021%29_1X7A6342.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Audi_A8_L_D5_IMG_0066.jpg/960px-Audi_A8_L_D5_IMG_0066.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Audi_A8_D5_%282021%29_1X7A0162.jpg/960px-Audi_A8_D5_%282021%29_1X7A0162.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 6
  },
  {
    "id": 120,
    "brand": "Audi",
    "model": "A8 L 60 TFSI Quattro",
    "year": 2025,
    "price": 106500,
    "originalPrice": 106500,
    "color": "Black",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 453,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Audi_A8_L_D5_IMG_0066.jpg/960px-Audi_A8_L_D5_IMG_0066.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Audi_A8_L_D5_IMG_0067.jpg/960px-Audi_A8_L_D5_IMG_0067.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Audi_A8_L_55_TFSI_Quattro_D5_Mythos_Black_Metallic_%288%29.jpg/960px-Audi_A8_L_55_TFSI_Quattro_D5_Mythos_Black_Metallic_%288%29.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 121,
    "brand": "Audi",
    "model": "S8 Quattro (D5)",
    "year": 2025,
    "price": 120288,
    "originalPrice": 125300,
    "color": "Gray",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 563,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 3.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Audi_S8_D5_Facelift_DSC_2857.jpg/960px-Audi_S8_D5_Facelift_DSC_2857.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Audi_S8_%28D5%29_Miami_Metro_Area%2C_USA.jpg/960px-Audi_S8_%28D5%29_Miami_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Audi_S8_%28D5%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Audi_S8_%28D5%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 122,
    "brand": "Audi",
    "model": "Q2 35 TFSI",
    "year": 2024,
    "price": 31759,
    "originalPrice": 34900,
    "color": "Gray",
    "engine": "1.5L I4 TFSI Turbo",
    "horsepower": 148,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 218,
    "acceleration": 8.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Audi_Q2_GA_Wien_25_July_2020_JM_%282%29.jpg/960px-Audi_Q2_GA_Wien_25_July_2020_JM_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Audi_Q2_GA_Wien_25_July_2020_JM_%281%29.jpg/960px-Audi_Q2_GA_Wien_25_July_2020_JM_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Audi_Q2_35_TDI_Premium_GA_Nano_Gray_Metallic_%2811%29.jpg/960px-Audi_Q2_35_TDI_Premium_GA_Nano_Gray_Metallic_%2811%29.jpg"
    ],
    "rating": 4.63,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 9
  },
  {
    "id": 123,
    "brand": "Audi",
    "model": "SQ2 Quattro",
    "year": 2024,
    "price": 48640,
    "originalPrice": 51200,
    "color": "Blue",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 296,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 4.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Audi_SQ2_IAA_2019_JM_0584.jpg/960px-Audi_SQ2_IAA_2019_JM_0584.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Audi_SQ2_%2801%29.jpg/960px-Audi_SQ2_%2801%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Audi_SQ2_%2803%29.jpg/960px-Audi_SQ2_%2803%29.jpg"
    ],
    "rating": 4.79,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 124,
    "brand": "Audi",
    "model": "Q3 45 TFSI Quattro",
    "year": 2025,
    "price": 38728,
    "originalPrice": 41200,
    "color": "White",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 230,
    "acceleration": 7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Audi_Q3_F3_DSC_7494.jpg/960px-Audi_Q3_F3_DSC_7494.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Audi_Q3_F3_DSC_7496.jpg/960px-Audi_Q3_F3_DSC_7496.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Audi_Q3_1Y7A4914.jpg/960px-Audi_Q3_1Y7A4914.jpg"
    ],
    "rating": 4.74,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 125,
    "brand": "Audi",
    "model": "Q3 Sportback 45 TFSI",
    "year": 2025,
    "price": 44500,
    "originalPrice": 44500,
    "color": "Orange",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 233,
    "acceleration": 6.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Audi_Q3_Sportback_IMG_3505.jpg/960px-Audi_Q3_Sportback_IMG_3505.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Audi_Q3_FJ_IAA_2025_DSC_2505.jpg/960px-Audi_Q3_FJ_IAA_2025_DSC_2505.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Audi_Q3_Sportback_1X7A0175.jpg/960px-Audi_Q3_Sportback_1X7A0175.jpg"
    ],
    "rating": 4.77,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 126,
    "brand": "Audi",
    "model": "RS Q3 Sportback",
    "year": 2024,
    "price": 71800,
    "originalPrice": 71800,
    "color": "Green",
    "engine": "2.5L I5 TFSI Turbo",
    "horsepower": 394,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 280,
    "acceleration": 4.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Audi_RS_Q3_F3_1X7A0887.jpg/960px-Audi_RS_Q3_F3_1X7A0887.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Audi_RS_Q3_F3_1X7A7091.jpg/960px-Audi_RS_Q3_F3_1X7A7091.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Audi_RS_Q3_Motorraum.JPG/960px-Audi_RS_Q3_Motorraum.JPG"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 127,
    "brand": "Audi",
    "model": "Q4 e-tron 55 Quattro",
    "year": 2025,
    "price": 51336,
    "originalPrice": 55200,
    "color": "Blue",
    "engine": "Dual Electric Motors",
    "horsepower": 335,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 180,
    "acceleration": 5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg/960px-Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Audi_Q4_e-tron_IAA_2021_1X7A0227.jpg/960px-Audi_Q4_e-tron_IAA_2021_1X7A0227.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Audi_e-tron%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1006%29.jpg/960px-Audi_e-tron%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1006%29.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 7
  },
  {
    "id": 128,
    "brand": "Audi",
    "model": "Q4 Sportback e-tron 55",
    "year": 2025,
    "price": 55290,
    "originalPrice": 58200,
    "color": "Silver",
    "engine": "Dual Electric Motors",
    "horsepower": 335,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 180,
    "acceleration": 5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg/960px-Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0158.jpg/960px-Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0158.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Audi_Q4_Sportback_e-tron_1X7A0300.jpg/960px-Audi_Q4_Sportback_e-tron_1X7A0300.jpg"
    ],
    "rating": 4.83,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 5
  },
  {
    "id": 129,
    "brand": "Audi",
    "model": "Q5 45 TFSI Quattro",
    "year": 2025,
    "price": 46530,
    "originalPrice": 49500,
    "color": "Black",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 261,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 240,
    "acceleration": 5.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Audi_Q5_FY_50_TFSI_e_Facelift_IMG_5284.jpg/960px-Audi_Q5_FY_50_TFSI_e_Facelift_IMG_5284.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_Q5_Sportback_IMG_5021.jpg/960px-Audi_Q5_Sportback_IMG_5021.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Audi_Q5_FY_Facelift_IMG_4139.jpg/960px-Audi_Q5_FY_Facelift_IMG_4139.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 130,
    "brand": "Audi",
    "model": "Q5 Sportback 45 TFSI",
    "year": 2025,
    "price": 52600,
    "originalPrice": 52600,
    "color": "Gray",
    "engine": "2.0L I4 Mild Hybrid",
    "horsepower": 261,
    "fuelType": "Hybrid",
    "transmission": "7-Speed S tronic",
    "topSpeed": 240,
    "acceleration": 5.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_Q5_Sportback_IMG_5021.jpg/960px-Audi_Q5_Sportback_IMG_5021.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Audi_Q5_Sportback_GU_DSC_9268.jpg/960px-Audi_Q5_Sportback_GU_DSC_9268.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Audi_Q5_Sportback_GU_DSC_9270.jpg/960px-Audi_Q5_Sportback_GU_DSC_9270.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 131,
    "brand": "Audi",
    "model": "SQ5 Quattro",
    "year": 2025,
    "price": 56064,
    "originalPrice": 58400,
    "color": "Blue",
    "engine": "3.0L V6 TFSI Turbo",
    "horsepower": 349,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_SQ5_Sportback_01X7A1612.jpg/960px-Audi_SQ5_Sportback_01X7A1612.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Audi_SQ5_Sportback_IMG_4932.jpg/960px-Audi_SQ5_Sportback_IMG_4932.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Audi_SQ5_Sportback_1X7A1613.jpg/960px-Audi_SQ5_Sportback_1X7A1613.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 132,
    "brand": "Audi",
    "model": "SQ5 Sportback Quattro",
    "year": 2025,
    "price": 61800,
    "originalPrice": 61800,
    "color": "Green",
    "engine": "3.0L V6 TFSI Turbo",
    "horsepower": 349,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_SQ5_Sportback_01X7A1612.jpg/960px-Audi_SQ5_Sportback_01X7A1612.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Audi_SQ5_Sportback_IMG_4932.jpg/960px-Audi_SQ5_Sportback_IMG_4932.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Audi_SQ5_Sportback_GU_DSC_9369.jpg/960px-Audi_SQ5_Sportback_GU_DSC_9369.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 133,
    "brand": "Audi",
    "model": "Q6 e-tron Quattro",
    "year": 2025,
    "price": 65800,
    "originalPrice": 65800,
    "color": "White",
    "engine": "Dual Electric Motors",
    "horsepower": 422,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Audi_Q6_e-tron_Sportback_DSC_9276.jpg/960px-Audi_Q6_e-tron_Sportback_DSC_9276.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Audi_Q6_e-tron%2C_IAA_Mobility_2023%2C_Munich_%28P1110383%29.jpg/960px-Audi_Q6_e-tron%2C_IAA_Mobility_2023%2C_Munich_%28P1110383%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Audi_Q6_e-tron_DSC_7043.jpg/960px-Audi_Q6_e-tron_DSC_7043.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 134,
    "brand": "Audi",
    "model": "SQ6 e-tron Quattro",
    "year": 2025,
    "price": 74200,
    "originalPrice": 74200,
    "color": "Gray",
    "engine": "Dual Electric Motors",
    "horsepower": 509,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 230,
    "acceleration": 4.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Audi_SQ6_e-tron_Automesse_Ludwigsburg_2024_IMG_1514.jpg/960px-Audi_SQ6_e-tron_Automesse_Ludwigsburg_2024_IMG_1514.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Audi_SQ6_e-tron_IMG_0510.jpg/960px-Audi_SQ6_e-tron_IMG_0510.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Audi_SQ6_e-tron_IMG_1003.jpg/960px-Audi_SQ6_e-tron_IMG_1003.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 135,
    "brand": "Audi",
    "model": "Q7 55 TFSI Quattro",
    "year": 2025,
    "price": 62510,
    "originalPrice": 65800,
    "color": "Black",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 5.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/2025_Audi_Q7_%284M%29_DSC_7492.jpg/960px-2025_Audi_Q7_%284M%29_DSC_7492.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2025_Audi_Q7_%284M%29_DSC_7473.jpg/960px-2025_Audi_Q7_%284M%29_DSC_7473.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/2025_Audi_Q7_%284M%29_DSC_7475.jpg/960px-2025_Audi_Q7_%284M%29_DSC_7475.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 136,
    "brand": "Audi",
    "model": "SQ7 Quattro",
    "year": 2025,
    "price": 90800,
    "originalPrice": 90800,
    "color": "Blue",
    "engine": "4.0L V8 Twin-Turbo",
    "horsepower": 500,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_SQ7_FL_IMG_3318.jpg/960px-Audi_SQ7_FL_IMG_3318.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2025_Audi_SQ7_DSC_8482.jpg/960px-2025_Audi_SQ7_DSC_8482.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Audi_SQ7%2C_Zadar_%28P1080725%29.jpg/960px-Audi_SQ7%2C_Zadar_%28P1080725%29.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 137,
    "brand": "Audi",
    "model": "Q8 55 TFSI Quattro",
    "year": 2025,
    "price": 71424,
    "originalPrice": 74400,
    "color": "Silver",
    "engine": "3.0L V6 Mild Hybrid",
    "horsepower": 335,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 5.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Audi_Q8_%284M%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Audi_Q8_%284M%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Audi_Q8_%284M%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Audi_Q8_%284M%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Audi_RS_Q8_%284M%2C_Facelift%29_%E2%80%93_f_28022026.jpg/960px-Audi_RS_Q8_%284M%2C_Facelift%29_%E2%80%93_f_28022026.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 138,
    "brand": "Audi",
    "model": "SQ8 Quattro",
    "year": 2025,
    "price": 97600,
    "originalPrice": 97600,
    "color": "Black",
    "engine": "4.0L V8 Twin-Turbo",
    "horsepower": 500,
    "fuelType": "Petrol",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 250,
    "acceleration": 4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Audi_SQ8_e-tron_IMG_1780.jpg/960px-Audi_SQ8_e-tron_IMG_1780.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Audi_SQ8_%E2%80%93_f_31122023.jpg/960px-Audi_SQ8_%E2%80%93_f_31122023.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Audi_SQ8_%E2%80%93_h_31122023.jpg/960px-Audi_SQ8_%E2%80%93_h_31122023.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 139,
    "brand": "Audi",
    "model": "RS Q8 Performance",
    "year": 2025,
    "price": 136200,
    "originalPrice": 136200,
    "color": "Green",
    "engine": "4.0L V8 Mild Hybrid",
    "horsepower": 631,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Tiptronic",
    "topSpeed": 305,
    "acceleration": 3.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Felicidade_A_very_happy_boy.jpg/960px-Felicidade_A_very_happy_boy.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2020_Audi_RS_Q8_Front.jpg/960px-2020_Audi_RS_Q8_Front.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/2020_Audi_RS_Q8_Rear.jpg/960px-2020_Audi_RS_Q8_Rear.jpg"
    ],
    "rating": 4.98,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 140,
    "brand": "Audi",
    "model": "Q8 e-tron 55 Quattro",
    "year": 2025,
    "price": 68816,
    "originalPrice": 74800,
    "color": "Gray",
    "engine": "Dual Electric Motors",
    "horsepower": 402,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 200,
    "acceleration": 5.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Audi_Q8_e-tron_Sportback_1X7A7094.jpg/960px-Audi_Q8_e-tron_Sportback_1X7A7094.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Audi_Q8_e-tron_edition_Dakar_DSC_7487.jpg/960px-Audi_Q8_e-tron_edition_Dakar_DSC_7487.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Audi_Q8_e-tron_edition_Dakar_DSC_7485.jpg/960px-Audi_Q8_e-tron_edition_Dakar_DSC_7485.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 8
  },
  {
    "id": 141,
    "brand": "Audi",
    "model": "SQ8 e-tron Quattro",
    "year": 2025,
    "price": 84412,
    "originalPrice": 89800,
    "color": "Red",
    "engine": "Tri Electric Motors",
    "horsepower": 496,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 210,
    "acceleration": 4.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Audi_SQ8_e-tron_IMG_1780.jpg/960px-Audi_SQ8_e-tron_IMG_1780.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Audi_SQ8_%E2%80%93_f_31122023.jpg/960px-Audi_SQ8_%E2%80%93_f_31122023.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Audi_SQ8_%E2%80%93_h_31122023.jpg/960px-Audi_SQ8_%E2%80%93_h_31122023.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 6
  },
  {
    "id": 142,
    "brand": "Audi",
    "model": "TT Coupe 45 TFSI Quattro",
    "year": 2023,
    "price": 46980,
    "originalPrice": 52200,
    "color": "White",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 4200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Audi_TT_8J_Roadster_%282018-09-26_Sp_r%29.jpg/960px-Audi_TT_8J_Roadster_%282018-09-26_Sp_r%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Audi_TT_1._Gen._%282007-05-06_03b%29.JPG/960px-Audi_TT_1._Gen._%282007-05-06_03b%29.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Audi_TT_Heck_%28Sp_2013-04-30_B%29.JPG/960px-Audi_TT_Heck_%28Sp_2013-04-30_B%29.JPG"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 10
  },
  {
    "id": 143,
    "brand": "Audi",
    "model": "TTS Coupe Competition",
    "year": 2023,
    "price": 57567,
    "originalPrice": 61900,
    "color": "Blue",
    "engine": "2.0L I4 TFSI Turbo",
    "horsepower": 288,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 250,
    "acceleration": 4.4,
    "mileage": 3100,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Audi_TTS_%288S%29_Facelift_1X7A6432.jpg/960px-Audi_TTS_%288S%29_Facelift_1X7A6432.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Audi_TTS_%288S%29_Facelift_1X7A6434.jpg/960px-Audi_TTS_%288S%29_Facelift_1X7A6434.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/2019_Audi_TTS_roadster_%288S%29_1X7A7380.jpg/960px-2019_Audi_TTS_roadster_%288S%29_1X7A7380.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 7
  },
  {
    "id": 144,
    "brand": "Audi",
    "model": "TT RS Coupe Iconic",
    "year": 2023,
    "price": 75500,
    "originalPrice": 75500,
    "color": "Gray",
    "engine": "2.5L I5 TFSI Turbo",
    "horsepower": 394,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 280,
    "acceleration": 3.6,
    "mileage": 2200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Audi_TT_RS_Main_Street_downtown_Montpelier_VT_November_2017.jpg/960px-Audi_TT_RS_Main_Street_downtown_Montpelier_VT_November_2017.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/d/d0/Audi_TT-RS.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Audi_TT_RS_Performance_Parts.jpg/960px-Audi_TT_RS_Performance_Parts.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 145,
    "brand": "Audi",
    "model": "R8 V10 Performance Coupe",
    "year": 2023,
    "price": 211000,
    "originalPrice": 211000,
    "color": "Yellow",
    "engine": "5.2L V10 FSI",
    "horsepower": 602,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 331,
    "acceleration": 3.2,
    "mileage": 1500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Audi_R8_GT_Spyder_MYLE_Festival_2025_DSC_9590.jpg/960px-Audi_R8_GT_Spyder_MYLE_Festival_2025_DSC_9590.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/White_Audi_R8_fl.jpg/960px-White_Audi_R8_fl.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2018_Audi_R8_Coupe_V10_plus_Front.jpg/960px-2018_Audi_R8_Coupe_V10_plus_Front.jpg"
    ],
    "rating": 4.99,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 146,
    "brand": "Audi",
    "model": "R8 V10 Performance Spyder",
    "year": 2023,
    "price": 224000,
    "originalPrice": 224000,
    "color": "Red",
    "engine": "5.2L V10 FSI",
    "horsepower": 602,
    "fuelType": "Petrol",
    "transmission": "7-Speed S tronic",
    "topSpeed": 329,
    "acceleration": 3.3,
    "mileage": 1900,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Audi_R8_GT_Spyder_MYLE_Festival_2025_DSC_9590.jpg/960px-Audi_R8_GT_Spyder_MYLE_Festival_2025_DSC_9590.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Audi_R8_Spyder_IAA_2019_JM_1141.jpg/960px-Audi_R8_Spyder_IAA_2019_JM_1141.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/2010_Audi_R8_Spyder_Quattro_V10_5.2.jpg/960px-2010_Audi_R8_Spyder_Quattro_V10_5.2.jpg"
    ],
    "rating": 4.98,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 147,
    "brand": "Audi",
    "model": "e-tron GT Quattro",
    "year": 2025,
    "price": 103075,
    "originalPrice": 108500,
    "color": "Silver",
    "engine": "Dual Electric Motors",
    "horsepower": 523,
    "fuelType": "Electric",
    "transmission": "2-Speed EV",
    "topSpeed": 245,
    "acceleration": 3.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Audi_e-tron_GT_1X7A0297.jpg/960px-Audi_e-tron_GT_1X7A0297.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/2024_Audi_S_e-tron_GT_DSC_2915.jpg/960px-2024_Audi_S_e-tron_GT_DSC_2915.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Audi_e-tron_GT_concept%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1005%29.jpg/960px-Audi_e-tron_GT_concept%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1005%29.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 5
  },
  {
    "id": 148,
    "brand": "Audi",
    "model": "RS e-tron GT Performance",
    "year": 2025,
    "price": 167000,
    "originalPrice": 167000,
    "color": "Black",
    "engine": "Dual Electric Motors",
    "horsepower": 912,
    "fuelType": "Electric",
    "transmission": "2-Speed EV",
    "topSpeed": 250,
    "acceleration": 2.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Audi_RS_e-tron_GT_1X7A1874.jpg/960px-Audi_RS_e-tron_GT_1X7A1874.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Audi_RS_e-tron_GT_1X7A1875.jpg/960px-Audi_RS_e-tron_GT_1X7A1875.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Audi_RS_e-tron_GT_IMG_0703.jpg/960px-Audi_RS_e-tron_GT_IMG_0703.jpg"
    ],
    "rating": 4.99,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 0
  },
  {
    "id": 149,
    "brand": "Audi",
    "model": "RS 2 Avant Classic",
    "year": 1995,
    "price": 118000,
    "originalPrice": 118000,
    "color": "Blue",
    "engine": "2.2L I5 Turbocharged",
    "horsepower": 311,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 262,
    "acceleration": 4.8,
    "mileage": 68000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Audi_RS2_Avant_MYLE_Festival_2025_DSC_9761.jpg/960px-Audi_RS2_Avant_MYLE_Festival_2025_DSC_9761.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/1994_Audi_RS2_2.jpg/960px-1994_Audi_RS2_2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Audi_RS2_Avant_.jpg/960px-Audi_RS2_Avant_.jpg"
    ],
    "rating": 4.95,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 150,
    "brand": "Audi",
    "model": "Ur-Quattro 20V",
    "year": 1990,
    "price": 135000,
    "originalPrice": 135000,
    "color": "White",
    "engine": "2.2L I5 20V Turbo",
    "horsepower": 217,
    "fuelType": "Petrol",
    "transmission": "5-Speed Manual",
    "topSpeed": 230,
    "acceleration": 6.3,
    "mileage": 54000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Audi_Sport_quattro_concept.jpg/960px-Audi_Sport_quattro_concept.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Audi_V8_quattro_DTM_Solitude_Revival_2022_1X7A0093.jpg/960px-Audi_V8_quattro_DTM_Solitude_Revival_2022_1X7A0093.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Audi_Sport_Quattro%2C_EMS_23%2C_Essen_%28P1170082%29.jpg/960px-Audi_Sport_Quattro%2C_EMS_23%2C_Essen_%28P1170082%29.jpg"
    ],
    "rating": 4.96,
    "inStock": "Limited",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 151,
    "brand": "Toyota",
    "model": "Corolla Sedan 1.8 Hybrid",
    "year": 2025,
    "price": 23275,
    "originalPrice": 24500,
    "color": "White",
    "engine": "1.8L I4 Hybrid",
    "horsepower": 138,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 9.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/2023_Toyota_Corolla_Touring_Sports_Hybrid_%28E210%29_IMG_7679.jpg/960px-2023_Toyota_Corolla_Touring_Sports_Hybrid_%28E210%29_IMG_7679.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9877.jpg/960px-2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9877.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9884.jpg/960px-2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9884.jpg"
    ],
    "rating": 4.78,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 152,
    "brand": "Toyota",
    "model": "Corolla Hatchback XSE",
    "year": 2025,
    "price": 25192,
    "originalPrice": 26800,
    "color": "Blue",
    "engine": "2.0L I4 Dynamic Force",
    "horsepower": 169,
    "fuelType": "Petrol",
    "transmission": "CVT",
    "topSpeed": 195,
    "acceleration": 8.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Suzuki_Swace_1X7A0433.jpg/960px-Suzuki_Swace_1X7A0433.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/2023_Suzuki_Swace_1X7A7186.jpg/960px-2023_Suzuki_Swace_1X7A7186.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Suzuki_Swace_%28LRM_20210814_100507%29.jpg/960px-Suzuki_Swace_%28LRM_20210814_100507%29.jpg"
    ],
    "rating": 4.74,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 6
  },
  {
    "id": 153,
    "brand": "Toyota",
    "model": "Corolla Cross Hybrid XSE",
    "year": 2025,
    "price": 31900,
    "originalPrice": 31900,
    "color": "Silver",
    "engine": "2.0L I4 Hybrid",
    "horsepower": 196,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Toyota_Corolla_Cross_Hybrid_1X7A1861.jpg/960px-Toyota_Corolla_Cross_Hybrid_1X7A1861.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Toyota_Corolla_Cross_Hybrid_1X7A1862.jpg/960px-Toyota_Corolla_Cross_Hybrid_1X7A1862.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/2022_Toyota_Corolla_Cross_L_FWD%2C_Front_Left%2C_11-21-2021.jpg/960px-2022_Toyota_Corolla_Cross_L_FWD%2C_Front_Left%2C_11-21-2021.jpg"
    ],
    "rating": 4.8,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 154,
    "brand": "Toyota",
    "model": "GR Corolla Circuit Edition",
    "year": 2025,
    "price": 45500,
    "originalPrice": 45500,
    "color": "Red",
    "engine": "1.6L I3 Turbocharged",
    "horsepower": 300,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 230,
    "acceleration": 4.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/2023-2025_Toyota_GR_Corolla_RZ_rear.jpg/960px-2023-2025_Toyota_GR_Corolla_RZ_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Toyota_Corolla_GR_Sport_Hybrid_Genf_2019_1Y7A5579.jpg/960px-Toyota_Corolla_GR_Sport_Hybrid_Genf_2019_1Y7A5579.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Toyota_GR_Corolla_%28E210%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_GR_Corolla_%28E210%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 155,
    "brand": "Toyota",
    "model": "Camry 2.5 Hybrid XSE (XV80)",
    "year": 2025,
    "price": 34900,
    "originalPrice": 34900,
    "color": "White",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 232,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 210,
    "acceleration": 6.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/%28USA-Massachusetts%29_Private_Toyota_Camry_NJ-Z22UKZ_rear_2024-06-06.jpg/960px-%28USA-Massachusetts%29_Private_Toyota_Camry_NJ-Z22UKZ_rear_2024-06-06.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/TOYOTA_CAMRY_%28XV80%29_China_%2826%29.jpg/960px-TOYOTA_CAMRY_%28XV80%29_China_%2826%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/TOYOTA_CAMRY_%28XV80%29_China_%2842%29.jpg/960px-TOYOTA_CAMRY_%28XV80%29_China_%2842%29.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 156,
    "brand": "Toyota",
    "model": "Camry TRD V6 (XV70)",
    "year": 2024,
    "price": 31464,
    "originalPrice": 34200,
    "color": "Black",
    "engine": "3.5L V6 Naturally Aspirated",
    "horsepower": 301,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 217,
    "acceleration": 5.6,
    "mileage": 4500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Toyota_Camry_%28XV70%29_IMG_9081.jpg/960px-Toyota_Camry_%28XV70%29_IMG_9081.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/TOYOTA_CAMRY_%28XV70%29_China_%285%29.jpg/960px-TOYOTA_CAMRY_%28XV70%29_China_%285%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/TOYOTA_CAMRY_%28XV70%29_China.jpg/960px-TOYOTA_CAMRY_%28XV70%29_China.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 8
  },
  {
    "id": 157,
    "brand": "Toyota",
    "model": "Avalon Touring",
    "year": 2022,
    "price": 37350,
    "originalPrice": 41500,
    "color": "Gray",
    "engine": "3.5L V6 Naturally Aspirated",
    "horsepower": 301,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 215,
    "acceleration": 6,
    "mileage": 12000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/0_Toyota_Avalon_%28XX50%29_1.jpg/960px-0_Toyota_Avalon_%28XX50%29_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/TOYOTA_AVALON_%28XX50%29_CHINA_VERSION_TRUNK.jpg/960px-TOYOTA_AVALON_%28XX50%29_CHINA_VERSION_TRUNK.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Toyota_Avalon_%28XX50%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Avalon_%28XX50%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 10
  },
  {
    "id": 158,
    "brand": "Toyota",
    "model": "Crown Signia Limited",
    "year": 2025,
    "price": 47990,
    "originalPrice": 47990,
    "color": "Bronze",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 240,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 190,
    "acceleration": 7.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2025_Toyota_Crown_Signia_Hybrid_Limited_%28United_States%29_front_view.png/960px-2025_Toyota_Crown_Signia_Hybrid_Limited_%28United_States%29_front_view.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2025_Toyota_Crown_Signia_Hybrid_Limited_%28United_States%29_rear_view.png/960px-2025_Toyota_Crown_Signia_Hybrid_Limited_%28United_States%29_rear_view.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/25_Toyota_Crown_Signia_Limited.jpg/960px-25_Toyota_Crown_Signia_Limited.jpg"
    ],
    "rating": 4.83,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 159,
    "brand": "Toyota",
    "model": "Crown Platinum Hybrid Max",
    "year": 2025,
    "price": 52790,
    "originalPrice": 54990,
    "color": "Gold",
    "engine": "2.4L I4 Turbo Hybrid",
    "horsepower": 340,
    "fuelType": "Hybrid",
    "transmission": "6-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 5.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Toyota_Crown_%28S235%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Crown_%28S235%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Toyota_Crown_%28S235%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Toyota_Crown_%28S235%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Toyota_Crown_Crossover_G_S235_Black_%282%29.jpg/960px-Toyota_Crown_Crossover_G_S235_Black_%282%29.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 160,
    "brand": "Toyota",
    "model": "Crown Sedan FCEV",
    "year": 2024,
    "price": 58500,
    "originalPrice": 58500,
    "color": "Black",
    "engine": "Hydrogen Fuel Cell",
    "horsepower": 182,
    "fuelType": "Hydrogen",
    "transmission": "Single-Speed EV",
    "topSpeed": 180,
    "acceleration": 8.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Toyota_Crown_Crossover_RS.jpg/960px-Toyota_Crown_Crossover_RS.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/2026_Toyota_Crown_Crossover_RS.jpg/960px-2026_Toyota_Crown_Crossover_RS.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/2026_Toyota_Crown_Crossover_RS_rear.jpg/960px-2026_Toyota_Crown_Crossover_RS_rear.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 161,
    "brand": "Toyota",
    "model": "Prius Prime XSE (PHEV)",
    "year": 2025,
    "price": 39600,
    "originalPrice": 39600,
    "color": "Yellow",
    "engine": "2.0L I4 Plug-in Hybrid",
    "horsepower": 220,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 177,
    "acceleration": 6.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Toyota_Prius_%28XW60%29_Plug-in_Hybrid_Automesse_Ludwigsburg_2023_1X7A0004.jpg/960px-Toyota_Prius_%28XW60%29_Plug-in_Hybrid_Automesse_Ludwigsburg_2023_1X7A0004.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Toyota_Prius_%28XW60%29_Plug-in_Hybrid_Automesse_Ludwigsburg_2023_1X7A0006.jpg/960px-Toyota_Prius_%28XW60%29_Plug-in_Hybrid_Automesse_Ludwigsburg_2023_1X7A0006.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Toyota_Prius_%28XW60%29_Plug-in_Hybrid_IMG_9905.jpg/960px-Toyota_Prius_%28XW60%29_Plug-in_Hybrid_IMG_9905.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "Hybrid",
    "discount": 0
  },
  {
    "id": 162,
    "brand": "Toyota",
    "model": "Prius AWD-e Limited",
    "year": 2022,
    "price": 25432,
    "originalPrice": 28900,
    "color": "Silver",
    "engine": "1.8L I4 Hybrid",
    "horsepower": 121,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 10.5,
    "mileage": 19000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/2015-2018_Toyota_Prius_S.jpg/960px-2015-2018_Toyota_Prius_S.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/2015-2018_Toyota_Prius_S_rear.jpg/960px-2015-2018_Toyota_Prius_S_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Toyota_Prius_%28XW50%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Prius_%28XW50%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.71,
    "inStock": "In Stock",
    "category": "Hybrid",
    "discount": 12
  },
  {
    "id": 163,
    "brand": "Toyota",
    "model": "Mirai Limited FCEV",
    "year": 2024,
    "price": 57048,
    "originalPrice": 67115,
    "color": "Blue",
    "engine": "Hydrogen Fuel Cell",
    "horsepower": 182,
    "fuelType": "Hydrogen",
    "transmission": "Single-Speed EV",
    "topSpeed": 175,
    "acceleration": 9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Toyota_Mirai_%28JPD20%29_IMG_5303.jpg/960px-Toyota_Mirai_%28JPD20%29_IMG_5303.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Mirai_%28JPD20%29_Classic-Gala_2022_1X7A0277.jpg/960px-Toyota_Mirai_%28JPD20%29_Classic-Gala_2022_1X7A0277.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Toyota_Mirai_%28JPD20%29_Classic-Gala_2022_1X7A0278.jpg/960px-Toyota_Mirai_%28JPD20%29_Classic-Gala_2022_1X7A0278.jpg"
    ],
    "rating": 4.78,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 15
  },
  {
    "id": 164,
    "brand": "Toyota",
    "model": "GR86 Trueno Edition",
    "year": 2024,
    "price": 34720,
    "originalPrice": 34720,
    "color": "White",
    "engine": "2.4L Flat-4 Boxer",
    "horsepower": 228,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 226,
    "acceleration": 6.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Suzuki_Across_%28XA50%29_1X7A6320.jpg/960px-Suzuki_Across_%28XA50%29_1X7A6320.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 165,
    "brand": "Toyota",
    "model": "GR Supra 3.0 Premium",
    "year": 2025,
    "price": 59400,
    "originalPrice": 59400,
    "color": "Red",
    "engine": "3.0L I6 Twin-Scroll Turbo",
    "horsepower": 382,
    "fuelType": "Petrol",
    "transmission": "6-Speed Manual",
    "topSpeed": 250,
    "acceleration": 3.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg/960px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9568.jpg/960px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9568.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9581.jpg/960px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9581.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 166,
    "brand": "Toyota",
    "model": "GR Supra 2.0 (A90)",
    "year": 2024,
    "price": 43654,
    "originalPrice": 46440,
    "color": "Yellow",
    "engine": "2.0L I4 Twin-Scroll Turbo",
    "horsepower": 255,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 250,
    "acceleration": 5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg/960px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Toyota_Supra_%28A90%29_in_competition_Auto_Zuerich_2023_1X7A1231.jpg/960px-Toyota_Supra_%28A90%29_in_competition_Auto_Zuerich_2023_1X7A1231.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9574.jpg/960px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9574.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 6
  },
  {
    "id": 167,
    "brand": "Toyota",
    "model": "GR Yaris RZ High Performance",
    "year": 2025,
    "price": 44900,
    "originalPrice": 44900,
    "color": "White",
    "engine": "1.6L I3 Turbocharged",
    "horsepower": 300,
    "fuelType": "Petrol",
    "transmission": "8-Speed Gazoo Direct",
    "topSpeed": 230,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Toyota_GR_Yaris_RZ_1X7A0252.jpg/960px-Toyota_GR_Yaris_RZ_1X7A0252.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Toyota_GR_Yaris_RC_%282024%29_Leonberg_2024_IMG_1063.jpg/960px-Toyota_GR_Yaris_RC_%282024%29_Leonberg_2024_IMG_1063.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg/960px-Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 168,
    "brand": "Toyota",
    "model": "Yaris Cross Hybrid GR Sport",
    "year": 2024,
    "price": 27342,
    "originalPrice": 29400,
    "color": "Silver",
    "engine": "1.5L I3 Hybrid",
    "horsepower": 130,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 170,
    "acceleration": 10.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1846.jpg/960px-Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1846.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1848.jpg/960px-Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1848.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg/960px-Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg"
    ],
    "rating": 4.72,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 7
  },
  {
    "id": 169,
    "brand": "Toyota",
    "model": "C-HR Plug-in Hybrid GR",
    "year": 2025,
    "price": 36955,
    "originalPrice": 38900,
    "color": "Orange",
    "engine": "2.0L I4 Plug-in Hybrid",
    "horsepower": 223,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Toyota_C-HR_Hybrid_%28AX20%29_DSC_7239.jpg/960px-Toyota_C-HR_Hybrid_%28AX20%29_DSC_7239.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Toyota_C-HR_hybrid_%28FL%29_1X7A6305.jpg/960px-Toyota_C-HR_hybrid_%28FL%29_1X7A6305.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Toyota_C-HR_hybrid_II_GR_Sport_1X7A1663.jpg/960px-Toyota_C-HR_hybrid_II_GR_Sport_1X7A1663.jpg"
    ],
    "rating": 4.79,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 170,
    "brand": "Toyota",
    "model": "bZ4X Limited AWD",
    "year": 2025,
    "price": 42462,
    "originalPrice": 47180,
    "color": "Gray",
    "engine": "Dual Electric Motors",
    "horsepower": 214,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 6.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Suzuki_Across_%28XA50%29_1X7A6320.jpg/960px-Suzuki_Across_%28XA50%29_1X7A6320.jpg"
    ],
    "rating": 4.73,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 10
  },
  {
    "id": 171,
    "brand": "Toyota",
    "model": "bZ3 Long Range EV",
    "year": 2024,
    "price": 26220,
    "originalPrice": 28500,
    "color": "White",
    "engine": "Front Electric Motor",
    "horsepower": 241,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 7.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Toyota_bZ3_02.jpg/960px-Toyota_bZ3_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Toyota_bZ3_01.jpg/960px-Toyota_bZ3_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Toyota_bZ3_03.jpg/960px-Toyota_bZ3_03.jpg"
    ],
    "rating": 4.68,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 8
  },
  {
    "id": 172,
    "brand": "Toyota",
    "model": "RAV4 Hybrid Limited",
    "year": 2025,
    "price": 40500,
    "originalPrice": 40500,
    "color": "Blue",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 219,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota_RAV4_Plug-in_Hybrid_GR_Sport_IMG_9896.jpg/960px-Toyota_RAV4_Plug-in_Hybrid_GR_Sport_IMG_9896.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Toyota_RAV4_Plug-in_Hybrid_GR_Sport_IMG_9891.jpg/960px-Toyota_RAV4_Plug-in_Hybrid_GR_Sport_IMG_9891.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2021_Toyota_RAV4_PHV.jpg/960px-2021_Toyota_RAV4_PHV.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 173,
    "brand": "Toyota",
    "model": "RAV4 Prime XSE (PHEV)",
    "year": 2025,
    "price": 46560,
    "originalPrice": 48500,
    "color": "Red",
    "engine": "2.5L I4 Plug-in Hybrid",
    "horsepower": 302,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 5.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Suzuki_Across_%28XA50%29_1X7A6320.jpg/960px-Suzuki_Across_%28XA50%29_1X7A6320.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Suzuki_Across_%28XA50%29_1X7A0314.jpg/960px-Suzuki_Across_%28XA50%29_1X7A0314.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 174,
    "brand": "Toyota",
    "model": "RAV4 TRD Off-Road",
    "year": 2024,
    "price": 36955,
    "originalPrice": 38900,
    "color": "Green",
    "engine": "2.5L I4 Dynamic Force",
    "horsepower": 203,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 8.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Toyota_RAV4_%28XA10%29_IMG_1260.jpg/960px-Toyota_RAV4_%28XA10%29_IMG_1260.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2025_Toyota_RAV4_Hybrid_Adventure_rear.jpg/960px-2025_Toyota_RAV4_Hybrid_Adventure_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Toyota%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1784%29.jpg/960px-Toyota%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1784%29.jpg"
    ],
    "rating": 4.8,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 175,
    "brand": "Toyota",
    "model": "Venza Limited Hybrid",
    "year": 2024,
    "price": 40190,
    "originalPrice": 43215,
    "color": "Red",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 219,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota_Venza_II_IMG001.jpg/960px-Toyota_Venza_II_IMG001.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Toyota_Venza_II_IMG002.jpg/960px-Toyota_Venza_II_IMG002.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/2011_Toyota_Venza_--_NHTSA_2.jpg/960px-2011_Toyota_Venza_--_NHTSA_2.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 7
  },
  {
    "id": 176,
    "brand": "Toyota",
    "model": "Highlander Hybrid Platinum",
    "year": 2025,
    "price": 51475,
    "originalPrice": 51475,
    "color": "Black",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 243,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.3,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Toyota_Highlander_Hybrid_%28XU70%29_1X7A0197.jpg/960px-Toyota_Highlander_Hybrid_%28XU70%29_1X7A0197.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota_Highlander_Hybrid_%28XU70%29_1X7A6359.jpg/960px-Toyota_Highlander_Hybrid_%28XU70%29_1X7A6359.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Toyota_Highlander_Hybrid_%28XU70%29_1X7A6356.jpg/960px-Toyota_Highlander_Hybrid_%28XU70%29_1X7A6356.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 177,
    "brand": "Toyota",
    "model": "Grand Highlander Hybrid Max",
    "year": 2025,
    "price": 58775,
    "originalPrice": 58775,
    "color": "Gray",
    "engine": "2.4L I4 Turbo Hybrid",
    "horsepower": 362,
    "fuelType": "Hybrid",
    "transmission": "6-Speed Automatic",
    "topSpeed": 200,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Toyota_Grand_Highlander_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Grand_Highlander_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/2024_Toyota_Grand_Highlander_XLE_AWD_in_Blueprint%2C_Front_Right%2C_09-10-2023.jpg/960px-2024_Toyota_Grand_Highlander_XLE_AWD_in_Blueprint%2C_Front_Right%2C_09-10-2023.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2024_Toyota_Grand_Highlander_front_view.jpg/960px-2024_Toyota_Grand_Highlander_front_view.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 178,
    "brand": "Toyota",
    "model": "4Runner TRD Pro",
    "year": 2025,
    "price": 66900,
    "originalPrice": 66900,
    "color": "Orange",
    "engine": "2.4L I4 i-FORCE MAX",
    "horsepower": 326,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 6.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Toyota_4Runner_%28N210%29_1X7A0418.jpg/960px-Toyota_4Runner_%28N210%29_1X7A0418.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Toyota_4Runner_SR5_-_03.jpg/960px-Toyota_4Runner_SR5_-_03.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Toyota_4Runner_SR5_-_01.jpg/960px-Toyota_4Runner_SR5_-_01.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 179,
    "brand": "Toyota",
    "model": "Sequoia TRD Pro",
    "year": 2025,
    "price": 80295,
    "originalPrice": 80295,
    "color": "White",
    "engine": "3.4L V6 Twin-Turbo Hybrid",
    "horsepower": 437,
    "fuelType": "Hybrid",
    "transmission": "10-Speed Automatic",
    "topSpeed": 185,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/2008_Toyota_Sequoia_SR5_--_NHTSA.jpg/960px-2008_Toyota_Sequoia_SR5_--_NHTSA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Toyota_Sequoia_%28XK80%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Sequoia_%28XK80%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/TOYOTA_SEQUOIA_%28XK60%29_China.jpg/960px-TOYOTA_SEQUOIA_%28XK60%29_China.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 180,
    "brand": "Toyota",
    "model": "Land Cruiser 300 VX",
    "year": 2025,
    "price": 96500,
    "originalPrice": 96500,
    "color": "White",
    "engine": "3.5L V6 Twin-Turbo",
    "horsepower": 409,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg/960px-Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 181,
    "brand": "Toyota",
    "model": "Land Cruiser 300 GR Sport",
    "year": 2025,
    "price": 112000,
    "originalPrice": 112000,
    "color": "Black",
    "engine": "3.5L V6 Twin-Turbo",
    "horsepower": 409,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg/960px-Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.99,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 182,
    "brand": "Toyota",
    "model": "Land Cruiser Prado (250)",
    "year": 2025,
    "price": 62450,
    "originalPrice": 62450,
    "color": "Blue",
    "engine": "2.4L I4 i-FORCE MAX",
    "horsepower": 326,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 7.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg/960px-Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 183,
    "brand": "Toyota",
    "model": "Land Cruiser 70 Heritage",
    "year": 2024,
    "price": 58900,
    "originalPrice": 58900,
    "color": "Gold",
    "engine": "2.8L I4 Turbodiesel",
    "horsepower": 201,
    "fuelType": "Diesel",
    "transmission": "6-Speed Automatic",
    "topSpeed": 160,
    "acceleration": 10.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/FJ_Cruiser_2007.jpg/960px-FJ_Cruiser_2007.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 184,
    "brand": "Toyota",
    "model": "FJ Cruiser Final Edition",
    "year": 2023,
    "price": 49400,
    "originalPrice": 52000,
    "color": "Gold",
    "engine": "4.0L V6 Naturally Aspirated",
    "horsepower": 270,
    "fuelType": "Petrol",
    "transmission": "5-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 7.6,
    "mileage": 2500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/FJ_Cruiser_2007.jpg/960px-FJ_Cruiser_2007.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 185,
    "brand": "Toyota",
    "model": "Fortuner Legender 4x4",
    "year": 2024,
    "price": 46560,
    "originalPrice": 48500,
    "color": "White",
    "engine": "2.8L I4 Turbodiesel",
    "horsepower": 201,
    "fuelType": "Diesel",
    "transmission": "6-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 9.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Toyota_Fortuner%2C_Cape_Town_%28P1060077%29.jpg/960px-Toyota_Fortuner%2C_Cape_Town_%28P1060077%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Toyota_Fortuner_India.jpg/960px-Toyota_Fortuner_India.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Toyota_Fortuner_in_Milnerton%2C_Cape_Town.jpg/960px-Toyota_Fortuner_in_Milnerton%2C_Cape_Town.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 186,
    "brand": "Toyota",
    "model": "Hilux GR Sport II",
    "year": 2025,
    "price": 53500,
    "originalPrice": 53500,
    "color": "Red",
    "engine": "2.8L I4 Turbodiesel",
    "horsepower": 201,
    "fuelType": "Diesel",
    "transmission": "6-Speed Automatic",
    "topSpeed": 175,
    "acceleration": 10,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Alsager_Carnival_-_fire_service_Toyota_Hilux_-_Jun_2025.jpg/960px-Alsager_Carnival_-_fire_service_Toyota_Hilux_-_Jun_2025.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Toyota_HiLux_GR_Sport_1X7A7281.jpg/960px-Toyota_HiLux_GR_Sport_1X7A7281.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Toyota_HiLux_FCEV_Prototype%2C_IAA_2024%2C_Hanover_%28P1200041%29.jpg/960px-Toyota_HiLux_FCEV_Prototype%2C_IAA_2024%2C_Hanover_%28P1200041%29.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Pickup",
    "discount": 0
  },
  {
    "id": 187,
    "brand": "Toyota",
    "model": "Tacoma TRD Pro (N400)",
    "year": 2025,
    "price": 63900,
    "originalPrice": 63900,
    "color": "Orange",
    "engine": "2.4L I4 i-FORCE MAX",
    "horsepower": 326,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Toyota_Tacoma_%28N300%29_TRD_IMG_6050.jpg/960px-Toyota_Tacoma_%28N300%29_TRD_IMG_6050.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Toyota_Tacoma_Huntington_Beach_Lifeguard.jpg/960px-Toyota_Tacoma_Huntington_Beach_Lifeguard.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Toyota_Tacoma_TRD_Off_Road_%28N400%29_IMG_9727_%28cropped%29.jpg/960px-Toyota_Tacoma_TRD_Off_Road_%28N400%29_IMG_9727_%28cropped%29.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "Pickup",
    "discount": 0
  },
  {
    "id": 188,
    "brand": "Toyota",
    "model": "Tundra TRD Pro (XK70)",
    "year": 2025,
    "price": 69610,
    "originalPrice": 72510,
    "color": "Red",
    "engine": "3.4L V6 i-FORCE MAX",
    "horsepower": 437,
    "fuelType": "Hybrid",
    "transmission": "10-Speed Automatic",
    "topSpeed": 185,
    "acceleration": 5.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/TOYOTA_TUNDRA_%28XK70%29_China.jpg/960px-TOYOTA_TUNDRA_%28XK70%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/TOYOTA_TUNDRA_%28XK70%29_China_%282%29.jpg/960px-TOYOTA_TUNDRA_%28XK70%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Toyota_Tundra_%28XK70%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Toyota_Tundra_%28XK70%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "Pickup",
    "discount": 4
  },
  {
    "id": 189,
    "brand": "Toyota",
    "model": "Tundra Capstone",
    "year": 2025,
    "price": 80725,
    "originalPrice": 80725,
    "color": "Black",
    "engine": "3.4L V6 i-FORCE MAX",
    "horsepower": 437,
    "fuelType": "Hybrid",
    "transmission": "10-Speed Automatic",
    "topSpeed": 185,
    "acceleration": 5.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/2007-Toyota-Tundra-DC-1.jpg/960px-2007-Toyota-Tundra-DC-1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Toyota_Tundra_at_2019_SF_Auto_Show.jpg/960px-Toyota_Tundra_at_2019_SF_Auto_Show.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/2022_Toyota_Tundra_TRD_Pro.jpg/960px-2022_Toyota_Tundra_TRD_Pro.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Pickup",
    "discount": 0
  },
  {
    "id": 190,
    "brand": "Toyota",
    "model": "Sienna Platinum AWD",
    "year": 2025,
    "price": 56905,
    "originalPrice": 56905,
    "color": "Silver",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 245,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Toyota_Sienna_--_07-09-2009.jpg/960px-Toyota_Sienna_--_07-09-2009.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Toyota_Sienna_in_Shanghai_20220129b.jpg/960px-Toyota_Sienna_in_Shanghai_20220129b.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Toyota_Sienna_in_Shanghai_20220129a.jpg/960px-Toyota_Sienna_in_Shanghai_20220129a.jpg"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 0
  },
  {
    "id": 191,
    "brand": "Toyota",
    "model": "Alphard Executive Lounge",
    "year": 2025,
    "price": 92000,
    "originalPrice": 92000,
    "color": "Black",
    "engine": "2.5L I4 Hybrid E-Four",
    "horsepower": 250,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 8.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Toyota_Alphard%2C_London_%28LRM_20240516_173241%29.jpg/960px-Toyota_Alphard%2C_London_%28LRM_20240516_173241%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Toyota_Alphard%2C_Johor_Bahru_%28P1110139%29.jpg/960px-Toyota_Alphard%2C_Johor_Bahru_%28P1110139%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_Alphard%2C_London_%28LRM_20240516_173228%29.jpg/960px-Toyota_Alphard%2C_London_%28LRM_20240516_173228%29.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 0
  },
  {
    "id": 192,
    "brand": "Toyota",
    "model": "Vellfire Z Premier",
    "year": 2025,
    "price": 89500,
    "originalPrice": 89500,
    "color": "White",
    "engine": "2.4L I4 Turbo",
    "horsepower": 275,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 190,
    "acceleration": 7.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Lexus_LM_350h_%28AAWH10%29_IMG_0031.jpg/960px-Lexus_LM_350h_%28AAWH10%29_IMG_0031.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 0
  },
  {
    "id": 193,
    "brand": "Toyota",
    "model": "Century SUV Flagship",
    "year": 2025,
    "price": 178000,
    "originalPrice": 178000,
    "color": "Silver",
    "engine": "3.5L V6 Plug-in Hybrid",
    "horsepower": 406,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 6.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Imperial_Processional_Car.jpg/960px-Imperial_Processional_Car.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.98,
    "inStock": "Limited",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 194,
    "brand": "Toyota",
    "model": "Century Sedan (G60)",
    "year": 2024,
    "price": 155000,
    "originalPrice": 155000,
    "color": "Black",
    "engine": "5.0L V8 Hybrid",
    "horsepower": 425,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 210,
    "acceleration": 6.1,
    "mileage": 1500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Imperial_Processional_Car.jpg/960px-Imperial_Processional_Car.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.97,
    "inStock": "Limited",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 195,
    "brand": "Toyota",
    "model": "Harrier Z Leather Hybrid",
    "year": 2024,
    "price": 41548,
    "originalPrice": 44200,
    "color": "Black",
    "engine": "2.5L I4 Hybrid E-Four",
    "horsepower": 219,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Lexus_RX_450h%2B_%28AALH16%29_1X7A1930.jpg/960px-Lexus_RX_450h%2B_%28AALH16%29_1X7A1930.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.83,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 196,
    "brand": "Toyota",
    "model": "Innova Zenix Q Hybrid",
    "year": 2024,
    "price": 36290,
    "originalPrice": 38200,
    "color": "Gray",
    "engine": "2.0L I4 Hybrid",
    "horsepower": 184,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 175,
    "acceleration": 9.4,
    "mileage": 0,
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/0/0e/Toyota_Innova_Zenix_%28Side%29%2C_Jakarta%2C_Indonesia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Toyota_Kijang_Innova_Zenix_%28Rear%29%2C_Jakarta%2C_Indonesia.jpg/960px-Toyota_Kijang_Innova_Zenix_%28Rear%29%2C_Jakarta%2C_Indonesia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Toyota_Kijang_Innova_Zenix_%28Front%29%2C_Jakarta%2C_Indonesia.jpg/960px-Toyota_Kijang_Innova_Zenix_%28Front%29%2C_Jakarta%2C_Indonesia.jpg"
    ],
    "rating": 4.75,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 5
  },
  {
    "id": 197,
    "brand": "Toyota",
    "model": "Raize GR Sport",
    "year": 2024,
    "price": 19780,
    "originalPrice": 21500,
    "color": "White",
    "engine": "1.0L I3 Turbo",
    "horsepower": 98,
    "fuelType": "Petrol",
    "transmission": "CVT",
    "topSpeed": 170,
    "acceleration": 10.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Daihatsu_Rocky_203_%28cropped%29.jpg/960px-Daihatsu_Rocky_203_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Daihatsu_Rocky_%28A250%29_in_Palembang%2C_SS.jpg/960px-Daihatsu_Rocky_%28A250%29_in_Palembang%2C_SS.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg"
    ],
    "rating": 4.65,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 8
  },
  {
    "id": 198,
    "brand": "Toyota",
    "model": "Rush GR Sport",
    "year": 2024,
    "price": 22227,
    "originalPrice": 23900,
    "color": "Silver",
    "engine": "1.5L I4 Dual VVT-i",
    "horsepower": 104,
    "fuelType": "Petrol",
    "transmission": "4-Speed Automatic",
    "topSpeed": 165,
    "acceleration": 12.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2008_Perodua_Nautica_4WD_5-door_SUV_%2801%29_%2833315928490%29.jpg/960px-2008_Perodua_Nautica_4WD_5-door_SUV_%2801%29_%2833315928490%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.6,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 7
  },
  {
    "id": 199,
    "brand": "Toyota",
    "model": "Granvia VIP Executive",
    "year": 2024,
    "price": 59375,
    "originalPrice": 62500,
    "color": "Black",
    "engine": "2.8L I4 Turbodiesel",
    "horsepower": 174,
    "fuelType": "Diesel",
    "transmission": "6-Speed Automatic",
    "topSpeed": 175,
    "acceleration": 11.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/1997_Toyota_Granvia_01.jpg/960px-1997_Toyota_Granvia_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Toyota_Granvia_002.jpg/960px-Toyota_Granvia_002.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Toyota_Granvia_003.jpg/960px-Toyota_Granvia_003.jpg"
    ],
    "rating": 4.79,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 5
  },
  {
    "id": 200,
    "brand": "Toyota",
    "model": "Land Cruiser 200 Heritage",
    "year": 2021,
    "price": 86500,
    "originalPrice": 86500,
    "color": "Black",
    "engine": "5.7L V8 Naturally Aspirated",
    "horsepower": 381,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.8,
    "mileage": 22000,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg/960px-Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Subaru_BRZ_%2C_Toronto.jpg/960px-Subaru_BRZ_%2C_Toronto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg/960px-Subaru_Solterra_ST-E_Auto_Zuerich_2023_1X7A1257.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 201,
    "brand": "Lexus",
    "model": "UX 300h F Sport",
    "year": 2025,
    "price": 40803,
    "originalPrice": 42950,
    "color": "Orange",
    "engine": "2.0L I4 Hybrid AWD",
    "horsepower": 196,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 7.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lexus_UX_250h_1X7A0837.jpg/960px-Lexus_UX_250h_1X7A0837.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Lexus_UX_250h%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A0319%29.jpg/960px-Lexus_UX_250h%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A0319%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Lexus_UX_250h_Genf_2018.jpg/960px-Lexus_UX_250h_Genf_2018.jpg"
    ],
    "rating": 4.8,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 202,
    "brand": "Lexus",
    "model": "LBX Morizo RR",
    "year": 2025,
    "price": 44500,
    "originalPrice": 44500,
    "color": "Gray",
    "engine": "1.6L I3 Turbocharged",
    "horsepower": 300,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 230,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Lexus_LBX_Auto_Zuerich_2023_1X7A1223.jpg/960px-Lexus_LBX_Auto_Zuerich_2023_1X7A1223.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lexus_LBX_Auto_Zuerich_2023_1X7A1221.jpg/960px-Lexus_LBX_Auto_Zuerich_2023_1X7A1221.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Lexus_LBX_DSC_7149.jpg/960px-Lexus_LBX_DSC_7149.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 203,
    "brand": "Lexus",
    "model": "NX 350h Luxury (AZ20)",
    "year": 2025,
    "price": 51400,
    "originalPrice": 51400,
    "color": "Green",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 240,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 200,
    "acceleration": 7.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Lexus_NX_%28AZ20%29_Overtrail_Auto_Zuerich_2024_DSC_6482.jpg/960px-Lexus_NX_%28AZ20%29_Overtrail_Auto_Zuerich_2024_DSC_6482.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Lexus_NX_350_%28TAZA25%29_1X7A0305.jpg/960px-Lexus_NX_350_%28TAZA25%29_1X7A0305.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Lexus_NX_350_%28TAZA25%29_1X7A0329.jpg/960px-Lexus_NX_350_%28TAZA25%29_1X7A0329.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 204,
    "brand": "Lexus",
    "model": "NX 450h+ F Sport (PHEV)",
    "year": 2025,
    "price": 60965,
    "originalPrice": 63505,
    "color": "Blue",
    "engine": "2.5L I4 Plug-in Hybrid",
    "horsepower": 304,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 200,
    "acceleration": 6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Lexus_NX_450h%2B_%28AAZH26%29_1X7A6042.jpg/960px-Lexus_NX_450h%2B_%28AAZH26%29_1X7A6042.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Lexus_NX_450h%2B_%28AAZH26%29_IMG_6339.jpg/960px-Lexus_NX_450h%2B_%28AAZH26%29_IMG_6339.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Lexus_NX_450h%2B_%28AAZH26%29_Auto_Zuerich_2021_IMG_0444.jpg/960px-Lexus_NX_450h%2B_%28AAZH26%29_Auto_Zuerich_2021_IMG_0444.jpg"
    ],
    "rating": 4.91,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 4
  },
  {
    "id": 205,
    "brand": "Lexus",
    "model": "RX 350h Luxury (AL30)",
    "year": 2025,
    "price": 59800,
    "originalPrice": 59800,
    "color": "Silver",
    "engine": "2.5L I4 Hybrid AWD",
    "horsepower": 246,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 200,
    "acceleration": 7.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Lexus_RX_450h%2B_PROTOTYPE_%28AALH16%29_rear.jpg/960px-Lexus_RX_450h%2B_PROTOTYPE_%28AALH16%29_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Lexus_RX_450h%2B_PROTOTYPE_%28AALH16%29_front.jpg/960px-Lexus_RX_450h%2B_PROTOTYPE_%28AALH16%29_front.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Lexus_RX350_%28AL30%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Lexus_RX350_%28AL30%29_Washington_DC_Metro_Area%2C_USA.jpg"
    ],
    "rating": 4.9,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 206,
    "brand": "Lexus",
    "model": "RX 500h F Sport Performance",
    "year": 2025,
    "price": 66150,
    "originalPrice": 66150,
    "color": "Red",
    "engine": "2.4L I4 Turbo Hybrid",
    "horsepower": 366,
    "fuelType": "Hybrid",
    "transmission": "6-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 5.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7076.jpg/960px-Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7076.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7079.jpg/960px-Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7079.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7073.jpg/960px-Lexus_RX_500h_F_Sport_Performance_%28TALH17%29_1X7A7073.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 207,
    "brand": "Lexus",
    "model": "RZ 450e Luxury AWD",
    "year": 2025,
    "price": 53865,
    "originalPrice": 59850,
    "color": "Bronze",
    "engine": "Dual Electric Motors",
    "horsepower": 308,
    "fuelType": "Electric",
    "transmission": "Single-Speed EV",
    "topSpeed": 160,
    "acceleration": 5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Lexus_RZ_450e_%28XEBM15%29_1X7A0836.jpg/960px-Lexus_RZ_450e_%28XEBM15%29_1X7A0836.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Lexus_RZ_450e_%28XEBM15%29_IMG_9993.jpg/960px-Lexus_RZ_450e_%28XEBM15%29_IMG_9993.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Lexus_RZ_450e_%28XEBM15%29_IMG_0680.jpg/960px-Lexus_RZ_450e_%28XEBM15%29_IMG_0680.jpg"
    ],
    "rating": 4.81,
    "inStock": "In Stock",
    "category": "Electric",
    "discount": 10
  },
  {
    "id": 208,
    "brand": "Lexus",
    "model": "TX 500h F Sport Performance",
    "year": 2025,
    "price": 70010,
    "originalPrice": 70010,
    "color": "White",
    "engine": "2.4L I4 Turbo Hybrid",
    "horsepower": 366,
    "fuelType": "Hybrid",
    "transmission": "6-Speed Automatic",
    "topSpeed": 200,
    "acceleration": 6.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/2024_Lexus_TX_500h_F_Sport_%28United_States%29_front_view.png/960px-2024_Lexus_TX_500h_F_Sport_%28United_States%29_front_view.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Lexus_TX_550h%2B_%282024%29_%2853626567768%29.jpg/960px-Lexus_TX_550h%2B_%282024%29_%2853626567768%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Lexus_TX350_%28AU10%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg/960px-Lexus_TX350_%28AU10%29_Washington_DC_Metro_Area%2C_USA_%281%29.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 209,
    "brand": "Lexus",
    "model": "GX 550 Overtrail+ (J250)",
    "year": 2025,
    "price": 77250,
    "originalPrice": 77250,
    "color": "Green",
    "engine": "3.4L V6 Twin-Turbo",
    "horsepower": 349,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 6.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/LEXUS_GX_550h_%28J250%29_China.jpg/960px-LEXUS_GX_550h_%28J250%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/LEXUS_GX_550h_%28J250%29_China_%282%29.jpg/960px-LEXUS_GX_550h_%28J250%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/LEXUS_GX_550h_%28J250%29_China_%284%29.jpg/960px-LEXUS_GX_550h_%28J250%29_China_%284%29.jpg"
    ],
    "rating": 4.95,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 210,
    "brand": "Lexus",
    "model": "LX 600 Ultra Luxury",
    "year": 2025,
    "price": 134490,
    "originalPrice": 134490,
    "color": "Black",
    "engine": "3.4L V6 Twin-Turbo",
    "horsepower": 409,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Lexus_LX_600_VJA310_Atomic_Silver_%282%29.jpg/960px-Lexus_LX_600_VJA310_Atomic_Silver_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/LEXUS_LX_600_F-SPORT_%28J310%29_China.jpg/960px-LEXUS_LX_600_F-SPORT_%28J310%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/LEXUS_LX_600_%28J310%29_China_%282%29.jpg/960px-LEXUS_LX_600_%28J310%29_China_%282%29.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 211,
    "brand": "Lexus",
    "model": "LX 600 F Sport Handling",
    "year": 2025,
    "price": 113800,
    "originalPrice": 113800,
    "color": "White",
    "engine": "3.4L V6 Twin-Turbo",
    "horsepower": 409,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/LEXUS_LX_700h_%28J310%29_China.jpg/960px-LEXUS_LX_700h_%28J310%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/LEXUS_LX_700h_%28J310%29_China_%286%29.jpg/960px-LEXUS_LX_700h_%28J310%29_China_%286%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/LEXUS_LX_700h_%28J310%29_China_%282%29.jpg/960px-LEXUS_LX_700h_%28J310%29_China_%282%29.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 212,
    "brand": "Lexus",
    "model": "IS 350 F Sport",
    "year": 2025,
    "price": 43653,
    "originalPrice": 45950,
    "color": "Blue",
    "engine": "3.5L V6 Naturally Aspirated",
    "horsepower": 311,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 230,
    "acceleration": 5.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/LEXUS_IS_F_SPORT_%28XE30%29_China.jpg/960px-LEXUS_IS_F_SPORT_%28XE30%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/LEXUS_IS_F_SPORT_%28XE30%29_China_%283%29.jpg/960px-LEXUS_IS_F_SPORT_%28XE30%29_China_%283%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/LEXUS_IS_F_SPORT_%28XE30%29_China_%284%29.jpg/960px-LEXUS_IS_F_SPORT_%28XE30%29_China_%284%29.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 213,
    "brand": "Lexus",
    "model": "IS 500 F Sport Performance",
    "year": 2025,
    "price": 60345,
    "originalPrice": 60345,
    "color": "Gray",
    "engine": "5.0L V8 Naturally Aspirated",
    "horsepower": 472,
    "fuelType": "Petrol",
    "transmission": "8-Speed Sport Direct",
    "topSpeed": 240,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Lexus_LS_500_VXFA50_Luxury_Sonic_Quartz_-_rear.jpg/960px-Lexus_LS_500_VXFA50_Luxury_Sonic_Quartz_-_rear.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Lexus_LS_500_VXFA50_FL_Executive_Sonic_Quartz_01.jpg/960px-Lexus_LS_500_VXFA50_FL_Executive_Sonic_Quartz_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lexus_LS_500_VXFA50_Premier_Manganese_Luster_01.jpg/960px-Lexus_LS_500_VXFA50_Premier_Manganese_Luster_01.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 214,
    "brand": "Lexus",
    "model": "ES 300h Ultra Luxury",
    "year": 2025,
    "price": 50271,
    "originalPrice": 53480,
    "color": "Silver",
    "engine": "2.5L I4 Hybrid",
    "horsepower": 215,
    "fuelType": "Hybrid",
    "transmission": "e-CVT",
    "topSpeed": 180,
    "acceleration": 8.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/LEXUS_ES_300h%28XZ10%29_China.jpg/960px-LEXUS_ES_300h%28XZ10%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/LEXUS_ES_300h_%28XV60%29_China_%2838%29.jpg/960px-LEXUS_ES_300h_%28XV60%29_China_%2838%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/LEXUS_ES_300h_%28XV60%29_China.jpg/960px-LEXUS_ES_300h_%28XV60%29_China.jpg"
    ],
    "rating": 4.88,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 6
  },
  {
    "id": 215,
    "brand": "Lexus",
    "model": "ES 350 F Sport Handling",
    "year": 2025,
    "price": 47168,
    "originalPrice": 49650,
    "color": "White",
    "engine": "3.5L V6 Naturally Aspirated",
    "horsepower": 302,
    "fuelType": "Petrol",
    "transmission": "8-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 6.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/LEXUS_ES_300h%28XZ10%29_China_%28188%29.jpg/960px-LEXUS_ES_300h%28XZ10%29_China_%28188%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/LEXUS_ES_300h%28XZ10%29_China_%28164%29.jpg/960px-LEXUS_ES_300h%28XZ10%29_China_%28164%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/LEXUS_ES_200_%28XZ10%29_China_%28208%29.jpg/960px-LEXUS_ES_200_%28XZ10%29_China_%28208%29.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 216,
    "brand": "Lexus",
    "model": "LS 500 Luxury AWD",
    "year": 2025,
    "price": 84935,
    "originalPrice": 84935,
    "color": "Black",
    "engine": "3.4L V6 Twin-Turbo",
    "horsepower": 416,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 250,
    "acceleration": 4.6,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/LEXUS_LS_500h_F-SPORT_%28XF50%29_China.jpg/960px-LEXUS_LS_500h_F-SPORT_%28XF50%29_China.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/LEXUS_LS_500h_F-SPORT_%28XF50%29_China_%282%29.jpg/960px-LEXUS_LS_500h_F-SPORT_%28XF50%29_China_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/LEXUS_LS_500h_%28XF50%29_China_%2867%29.jpg/960px-LEXUS_LS_500h_%28XF50%29_China_%2867%29.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 217,
    "brand": "Lexus",
    "model": "LS 500h Executive",
    "year": 2025,
    "price": 110938,
    "originalPrice": 115560,
    "color": "Gray",
    "engine": "3.5L V6 Multi-Stage Hybrid",
    "horsepower": 354,
    "fuelType": "Hybrid",
    "transmission": "Multi-Stage e-CVT",
    "topSpeed": 250,
    "acceleration": 5.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Lexus_LS_500h_of_the_Governor_of_South_Australia_at_the_State_Opening_of_the_Parliament_of_South_Australia_2026_%28028A2917%29.jpg/960px-Lexus_LS_500h_of_the_Governor_of_South_Australia_at_the_State_Opening_of_the_Parliament_of_South_Australia_2026_%28028A2917%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1334%29.jpg/960px-GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1334%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/LEXUS_LS_500h_%28XF50%29_China_%2849%29.jpg/960px-LEXUS_LS_500h_%28XF50%29_China_%2849%29.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 218,
    "brand": "Lexus",
    "model": "RC F Track Edition",
    "year": 2024,
    "price": 101170,
    "originalPrice": 101170,
    "color": "Gray",
    "engine": "5.0L V8 Naturally Aspirated",
    "horsepower": 472,
    "fuelType": "Petrol",
    "transmission": "8-Speed Sport Direct",
    "topSpeed": 270,
    "acceleration": 3.96,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Lexus_RC_F_Final_Edition.jpg/960px-Lexus_RC_F_Final_Edition.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Lexus_RC-F_Track_Edition_Genf_2019_1Y7A5848.jpg/960px-Lexus_RC-F_Track_Edition_Genf_2019_1Y7A5848.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Lexus_RC%2C_IAA_2017%2C_%281Y7A3392%29.jpg/960px-Lexus_RC%2C_IAA_2017%2C_%281Y7A3392%29.jpg"
    ],
    "rating": 4.94,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 219,
    "brand": "Lexus",
    "model": "LC 500 Coupe Bespoke",
    "year": 2025,
    "price": 101100,
    "originalPrice": 101100,
    "color": "Red",
    "engine": "5.0L V8 Naturally Aspirated",
    "horsepower": 471,
    "fuelType": "Petrol",
    "transmission": "10-Speed Direct-Shift",
    "topSpeed": 270,
    "acceleration": 4.4,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Lexus_LC_500_Sport_%2B_Auto_2017_1.jpg/960px-Lexus_LC_500_Sport_%2B_Auto_2017_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Lexus_LC_500_Sport_%2B_Auto_2017.jpg/960px-Lexus_LC_500_Sport_%2B_Auto_2017.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Lexus_LC.jpg/960px-Lexus_LC.jpg"
    ],
    "rating": 4.97,
    "inStock": "In Stock",
    "category": "Coupe",
    "discount": 0
  },
  {
    "id": 220,
    "brand": "Lexus",
    "model": "LFA V10 Supercar",
    "year": 2012,
    "price": 895000,
    "originalPrice": 895000,
    "color": "White",
    "engine": "4.8L V10 Naturally Aspirated",
    "horsepower": 552,
    "fuelType": "Petrol",
    "transmission": "6-Speed ASG",
    "topSpeed": 325,
    "acceleration": 3.7,
    "mileage": 4200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2012_Lexus_LFA_Spider.jpg/960px-2012_Lexus_LFA_Spider.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/2025_Lexus_LFA_Concept.jpg/960px-2025_Lexus_LFA_Concept.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2012_Lexus_LFA_Spider_rear.jpg/960px-2012_Lexus_LFA_Spider_rear.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Sports",
    "discount": 0
  },
  {
    "id": 221,
    "brand": "Chevrolet",
    "model": "Cobalt LTZ AT (GM UZ)",
    "year": 2025,
    "price": 14800,
    "originalPrice": 14800,
    "color": "White",
    "engine": "1.5L I4 DOHC",
    "horsepower": 106,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 170,
    "acceleration": 11.7,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Chevrolet_Cobalt_SS_SC2.jpg/960px-Chevrolet_Cobalt_SS_SC2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Chevrolet-Cobalt-Coupe.JPG/960px-Chevrolet-Cobalt-Coupe.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Chevrolet_Cobalt._Chilonzor-5_avenue%2C_Tashkent%2C_Uzbekistan.jpg/960px-Chevrolet_Cobalt._Chilonzor-5_avenue%2C_Tashkent%2C_Uzbekistan.jpg"
    ],
    "rating": 4.82,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 0
  },
  {
    "id": 222,
    "brand": "Chevrolet",
    "model": "Lacetti Gentra Elegant Plus",
    "year": 2024,
    "price": 15552,
    "originalPrice": 16200,
    "color": "Black",
    "engine": "1.5L I4 DOHC",
    "horsepower": 106,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 11.9,
    "mileage": 1200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Daewoo_Lacetti_CDX.JPG/960px-Daewoo_Lacetti_CDX.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Daewoo_Lacetti_Warsaw.jpg/960px-Daewoo_Lacetti_Warsaw.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/2020-2024_Chevrolet_Lacetti_sedan_silver_front.jpg/960px-2020-2024_Chevrolet_Lacetti_sedan_silver_front.jpg"
    ],
    "rating": 4.86,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 223,
    "brand": "Chevrolet",
    "model": "Onix Premier 2 Turbo",
    "year": 2025,
    "price": 17955,
    "originalPrice": 18900,
    "color": "Gray",
    "engine": "1.2L I3 Turbo",
    "horsepower": 132,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 190,
    "acceleration": 9.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Chevrolet_Onix_RS%2C_EVA-01.jpg/960px-Chevrolet_Onix_RS%2C_EVA-01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Chevrolet_Onix_RS%2C_EVA-01-2.jpg/960px-Chevrolet_Onix_RS%2C_EVA-01-2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Chevrolet_Onix_20150814-DSC05650.JPG/960px-Chevrolet_Onix_20150814-DSC05650.JPG"
    ],
    "rating": 4.84,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 5
  },
  {
    "id": 224,
    "brand": "Chevrolet",
    "model": "Tracker Premier Plus",
    "year": 2025,
    "price": 21280,
    "originalPrice": 22400,
    "color": "Blue",
    "engine": "1.2L I3 Turbo",
    "horsepower": 132,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 185,
    "acceleration": 10.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Chevrolet-Tracker-4door.jpg/960px-Chevrolet-Tracker-4door.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Chevrolet_Tracker_2021_%28front%29.png/960px-Chevrolet_Tracker_2021_%28front%29.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Coche_Chevrolet_Tracker_en_Mazatl%C3%A1n%2C_11_de_junio_de_2022.jpg/960px-Coche_Chevrolet_Tracker_en_Mazatl%C3%A1n%2C_11_de_junio_de_2022.jpg"
    ],
    "rating": 4.87,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 225,
    "brand": "Chevrolet",
    "model": "Malibu 2 Turbo Premier",
    "year": 2025,
    "price": 32160,
    "originalPrice": 33500,
    "color": "Black",
    "engine": "2.0L I4 Turbo",
    "horsepower": 253,
    "fuelType": "Petrol",
    "transmission": "9-Speed Automatic",
    "topSpeed": 230,
    "acceleration": 6.2,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chevrolet_Malibu_XL_facelift.jpg/960px-Chevrolet_Malibu_XL_facelift.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Chevrolet_Malibu_XL_%28front%29_24_September_2024.jpg/960px-Chevrolet_Malibu_XL_%28front%29_24_September_2024.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Chevrolet_Malibu_XL_%28rear%29_24_September_2024.jpg/960px-Chevrolet_Malibu_XL_%28rear%29_24_September_2024.jpg"
    ],
    "rating": 4.93,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 4
  },
  {
    "id": 226,
    "brand": "Chevrolet",
    "model": "Equinox RS AWD",
    "year": 2025,
    "price": 34686,
    "originalPrice": 36900,
    "color": "Red",
    "engine": "2.0L I4 Turbo",
    "horsepower": 237,
    "fuelType": "Petrol",
    "transmission": "9-Speed Automatic",
    "topSpeed": 215,
    "acceleration": 7.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Chevrolet_Equinox_%28third_generation%29_1X7A6226.jpg/960px-Chevrolet_Equinox_%28third_generation%29_1X7A6226.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_%D0%BF%D0%BE%D0%BB%D0%B8%D1%86%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_Chevrolet_Equinox_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%90%D0%B1%D0%B0%D1%8F.jpg/960px-%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_%D0%BF%D0%BE%D0%BB%D0%B8%D1%86%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_Chevrolet_Equinox_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%90%D0%B1%D0%B0%D1%8F.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Chevrolet_Equinox_LT_%28III%2C_Facelift%29_%E2%80%93_f_05102022.jpg/960px-Chevrolet_Equinox_LT_%28III%2C_Facelift%29_%E2%80%93_f_05102022.jpg"
    ],
    "rating": 4.89,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 6
  },
  {
    "id": 227,
    "brand": "Chevrolet",
    "model": "Traverse Premier AWD",
    "year": 2025,
    "price": 58500,
    "originalPrice": 58500,
    "color": "White",
    "engine": "3.6L V6 Naturally Aspirated",
    "horsepower": 318,
    "fuelType": "Petrol",
    "transmission": "9-Speed Automatic",
    "topSpeed": 210,
    "acceleration": 7.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Chevrolet_Traverse_%28Lambda%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Chevrolet_Traverse_%28Lambda%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Chevrolet_Traverse_LS_1_--_11-13-2009.jpg/960px-Chevrolet_Traverse_LS_1_--_11-13-2009.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/2017_Chevrolet_Traverse_LS_AWD%2C_08-14-2022.jpg/960px-2017_Chevrolet_Traverse_LS_AWD%2C_08-14-2022.jpg"
    ],
    "rating": 4.92,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 228,
    "brand": "Chevrolet",
    "model": "Tahoe RST 5.3L V8",
    "year": 2025,
    "price": 89500,
    "originalPrice": 89500,
    "color": "Black",
    "engine": "5.3L V8 EcoTec3",
    "horsepower": 355,
    "fuelType": "Petrol",
    "transmission": "10-Speed Automatic",
    "topSpeed": 180,
    "acceleration": 7.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Chevrolet_Tahoe_%28GMTT1XX%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Chevrolet_Tahoe_%28GMTT1XX%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Chevrolet_Tahoe_%28GMT820%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Chevrolet_Tahoe_%28GMT820%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Chevrolet_Tahoe_2.jpg/960px-Chevrolet_Tahoe_2.jpg"
    ],
    "rating": 4.96,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 0
  },
  {
    "id": 229,
    "brand": "Chevrolet",
    "model": "Trailblazer LTZ V6",
    "year": 2024,
    "price": 33294,
    "originalPrice": 35800,
    "color": "Silver",
    "engine": "3.6L V6 Naturally Aspirated",
    "horsepower": 275,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 195,
    "acceleration": 7.8,
    "mileage": 2500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2020_Chevrolet_Trailblazer_RS_black.jpg/960px-2020_Chevrolet_Trailblazer_RS_black.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Chevrolet_Trailblazer_%28GMT360%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Chevrolet_Trailblazer_%28GMT360%29_Washington_DC_Metro_Area%2C_USA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Chevrolet_Trailblazer_4x4_LTZ_Z71.jpg/960px-Chevrolet_Trailblazer_4x4_LTZ_Z71.jpg"
    ],
    "rating": 4.85,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 7
  },
  {
    "id": 230,
    "brand": "Chevrolet",
    "model": "Captiva 5 Premier",
    "year": 2025,
    "price": 26505,
    "originalPrice": 27900,
    "color": "White",
    "engine": "1.5L I4 Turbo",
    "horsepower": 149,
    "fuelType": "Petrol",
    "transmission": "CVT",
    "topSpeed": 180,
    "acceleration": 10.8,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Baojun_530_02_China_2018-03-20.jpg/960px-Baojun_530_02_China_2018-03-20.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/CHEVROLET_CAPTIVA_China_%287%29.jpg/960px-CHEVROLET_CAPTIVA_China_%287%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/CHEVROLET_CAPTIVA_China.jpg/960px-CHEVROLET_CAPTIVA_China.jpg"
    ],
    "rating": 4.78,
    "inStock": "In Stock",
    "category": "SUV",
    "discount": 5
  },
  {
    "id": 231,
    "brand": "Chevrolet",
    "model": "Monza RS 1.3 Turbo",
    "year": 2025,
    "price": 18236,
    "originalPrice": 19400,
    "color": "Red",
    "engine": "1.3L I3 Mild Hybrid Turbo",
    "horsepower": 163,
    "fuelType": "Hybrid",
    "transmission": "6-Speed DCT",
    "topSpeed": 195,
    "acceleration": 8.9,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Chevrolet_Monza_IMG003.jpg/960px-Chevrolet_Monza_IMG003.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Chevrolet_Monza_IMG001.jpg/960px-Chevrolet_Monza_IMG001.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Chevrolet_Monza_of_Ben_Dunn%2C_Adelaide%2C_2022.jpg/960px-Chevrolet_Monza_of_Ben_Dunn%2C_Adelaide%2C_2022.jpg"
    ],
    "rating": 4.83,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 6
  },
  {
    "id": 232,
    "brand": "Chevrolet",
    "model": "Nexia 3 LTZ AT",
    "year": 2023,
    "price": 11868,
    "originalPrice": 12900,
    "color": "Silver",
    "engine": "1.5L I4 SOHC",
    "horsepower": 106,
    "fuelType": "Petrol",
    "transmission": "6-Speed Automatic",
    "topSpeed": 175,
    "acceleration": 11.9,
    "mileage": 6500,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Chevrolet_%28Daewoo%29_Nexia_in_Beshchinar_Mahallah%2C_Tashkent_02.jpg/960px-Chevrolet_%28Daewoo%29_Nexia_in_Beshchinar_Mahallah%2C_Tashkent_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Chevrolet_%28Daewoo%29_Nexia_in_Beshchinar_Mahallah%2C_Tashkent_01.jpg/960px-Chevrolet_%28Daewoo%29_Nexia_in_Beshchinar_Mahallah%2C_Tashkent_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Chevrolet_Nexia._Islom_sivilizatsiyasi_markazi.jpg/960px-Chevrolet_Nexia._Islom_sivilizatsiyasi_markazi.jpg"
    ],
    "rating": 4.75,
    "inStock": "In Stock",
    "category": "Sedan",
    "discount": 8
  },
  {
    "id": 233,
    "brand": "Chevrolet",
    "model": "Spark LTZ (M300)",
    "year": 2023,
    "price": 10488,
    "originalPrice": 11400,
    "color": "Blue",
    "engine": "1.25L I4 DOHC",
    "horsepower": 85,
    "fuelType": "Petrol",
    "transmission": "4-Speed Automatic",
    "topSpeed": 164,
    "acceleration": 12.9,
    "mileage": 8200,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Chevrolet_Spark._Bukhara%2C_Uzbekistan.jpg/960px-Chevrolet_Spark._Bukhara%2C_Uzbekistan.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/0_Chevrolet_Spark_%28M300%29_2.jpg/960px-0_Chevrolet_Spark_%28M300%29_2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/0_Chevrolet_Spark_%28M300%29_4.jpg/960px-0_Chevrolet_Spark_%28M300%29_4.jpg"
    ],
    "rating": 4.72,
    "inStock": "In Stock",
    "category": "Compact",
    "discount": 8
  },
  {
    "id": 234,
    "brand": "Chevrolet",
    "model": "Damas Van DLX",
    "year": 2025,
    "price": 8900,
    "originalPrice": 8900,
    "color": "White",
    "engine": "0.8L I3 SOHC",
    "horsepower": 38,
    "fuelType": "Petrol",
    "transmission": "5-Speed Manual",
    "topSpeed": 110,
    "acceleration": 22,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_Daewoo_Damas_%D0%BD%D0%B0_%D0%A2%D0%BE%D0%BB%D0%B5_%D0%B1%D0%B8-%D0%91%D0%B0%D0%B9%D0%B7%D0%B0%D0%BA%D0%BE%D0%B2%D0%B0.jpg/960px-%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_Daewoo_Damas_%D0%BD%D0%B0_%D0%A2%D0%BE%D0%BB%D0%B5_%D0%B1%D0%B8-%D0%91%D0%B0%D0%B9%D0%B7%D0%B0%D0%BA%D0%BE%D0%B2%D0%B0.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/1977_Suzuki_Carry_Wide.jpg/960px-1977_Suzuki_Carry_Wide.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/2009-2012_Suzuki_Carry_DA63T.jpg/960px-2009-2012_Suzuki_Carry_DA63T.jpg"
    ],
    "rating": 4.65,
    "inStock": "In Stock",
    "category": "MPV",
    "discount": 0
  },
  {
    "id": 235,
    "brand": "Chevrolet",
    "model": "Labo Mini Truck",
    "year": 2025,
    "price": 9200,
    "originalPrice": 9200,
    "color": "White",
    "engine": "0.8L I3 SOHC",
    "horsepower": 38,
    "fuelType": "Petrol",
    "transmission": "5-Speed Manual",
    "topSpeed": 105,
    "acceleration": 23,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/%D0%91%D0%BE%D1%80%D0%B0%D0%BB%D0%B4%D0%B0%D0%B9%2C_Chevrolet_Labo_%D0%BD%D0%B0_%D0%90%D1%8D%D1%80%D0%BE%D0%B4%D1%80%D0%BE%D0%BC%D0%BD%D0%BE%D0%B9_98.jpg/960px-%D0%91%D0%BE%D1%80%D0%B0%D0%BB%D0%B4%D0%B0%D0%B9%2C_Chevrolet_Labo_%D0%BD%D0%B0_%D0%90%D1%8D%D1%80%D0%BE%D0%B4%D1%80%D0%BE%D0%BC%D0%BD%D0%BE%D0%B9_98.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Daewoo_%28GM_Uzbekistan%29_Labo._Botkin_qabristoni._Toshkent_01.jpg/960px-Daewoo_%28GM_Uzbekistan%29_Labo._Botkin_qabristoni._Toshkent_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/1977_Suzuki_Carry_Wide.jpg/960px-1977_Suzuki_Carry_Wide.jpg"
    ],
    "rating": 4.68,
    "inStock": "In Stock",
    "category": "Pickup",
    "discount": 0
  },
  {
    "id": 236,
    "brand": "Limited Edition",
    "model": "Bugatti Chiron Super Sport 300+",
    "year": 2024,
    "price": 3900000,
    "originalPrice": 3900000,
    "color": "Black",
    "engine": "8.0L W16 Quad-Turbo",
    "horsepower": 1578,
    "fuelType": "Petrol",
    "transmission": "7-Speed Ricardo DCT",
    "topSpeed": 490,
    "acceleration": 2.4,
    "mileage": 320,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Bugatti_Chiron_Super_Sport.jpg/960px-Bugatti_Chiron_Super_Sport.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2020_Bugatti_Chiron_Super_Sport_300%2B_Prototype_Front.jpg/960px-2020_Bugatti_Chiron_Super_Sport_300%2B_Prototype_Front.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2022_Bugatti_Chiron_Super_Sport_WRE.jpg/960px-2022_Bugatti_Chiron_Super_Sport_WRE.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Limited Edition",
    "discount": 0
  },
  {
    "id": 237,
    "brand": "Limited Edition",
    "model": "Ferrari LaFerrari Aperta",
    "year": 2024,
    "price": 3500000,
    "originalPrice": 3500000,
    "color": "Red",
    "engine": "6.3L V12 HY-KERS Hybrid",
    "horsepower": 950,
    "fuelType": "Hybrid",
    "transmission": "7-Speed F1 DCT",
    "topSpeed": 352,
    "acceleration": 2.6,
    "mileage": 450,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Ferrari_LaFerrari_GIMS_2024_1X7A2272.jpg/960px-Ferrari_LaFerrari_GIMS_2024_1X7A2272.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Le%C3%B3n_Ferrari.jpg/960px-Le%C3%B3n_Ferrari.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Geneva_MotorShow_2013_-_Ferrari_LaFerrari_front_light.jpg/960px-Geneva_MotorShow_2013_-_Ferrari_LaFerrari_front_light.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Limited Edition",
    "discount": 0
  },
  {
    "id": 238,
    "brand": "Limited Edition",
    "model": "Lamborghini Revuelto Opera Unica",
    "year": 2025,
    "price": 695000,
    "originalPrice": 695000,
    "color": "Orange",
    "engine": "6.5L V12 Plug-in Hybrid",
    "horsepower": 1001,
    "fuelType": "Hybrid",
    "transmission": "8-Speed Transverse DCT",
    "topSpeed": 350,
    "acceleration": 2.5,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Lamborghini_Revuelto_DSC_6987.jpg/960px-Lamborghini_Revuelto_DSC_6987.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Lamborghini_Revuelto_DSC_6985.jpg/960px-Lamborghini_Revuelto_DSC_6985.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg/960px-Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Limited Edition",
    "discount": 0
  },
  {
    "id": 239,
    "brand": "Limited Edition",
    "model": "Pagani Huayra Roadster BC",
    "year": 2024,
    "price": 3500000,
    "originalPrice": 3500000,
    "color": "Silver",
    "engine": "6.0L V12 AMG Twin-Turbo",
    "horsepower": 791,
    "fuelType": "Petrol",
    "transmission": "7-Speed Xtrac AMT",
    "topSpeed": 370,
    "acceleration": 2.8,
    "mileage": 180,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170496%29.jpg/960px-Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170496%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170493-RR%29.jpg/960px-Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170493-RR%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170491-RR%29.jpg/960px-Pagani_Huayra_BC_Roadster%2C_BAS_24%2C_Brussels_%28P1170491-RR%29.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Limited Edition",
    "discount": 0
  },
  {
    "id": 240,
    "brand": "Limited Edition",
    "model": "Rolls-Royce Phantom Series II Bespoke",
    "year": 2025,
    "price": 1150000,
    "originalPrice": 1150000,
    "color": "Gold",
    "engine": "6.75L V12 Twin-Turbo",
    "horsepower": 563,
    "fuelType": "Petrol",
    "transmission": "8-Speed Satellite Aided",
    "topSpeed": 250,
    "acceleration": 5.1,
    "mileage": 0,
    "images": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Miami_Concours_parking.jpg/960px-Miami_Concours_parking.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/2012_Geneva_Motor_Show_-_Bugatti_Veyron_%286849198234%29.jpg/960px-2012_Geneva_Motor_Show_-_Bugatti_Veyron_%286849198234%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Supercars_and_Hypercars_%2816596278942%29.jpg/960px-Supercars_and_Hypercars_%2816596278942%29.jpg"
    ],
    "rating": 5,
    "inStock": "Limited",
    "category": "Limited Edition",
    "discount": 0
  }
];

  // ========================================================================
  // MULTI-LANGUAGE DICTIONARY (UZ / RU / EN)
  // ========================================================================
  const I18N = {
    uz: {
      nav_home: 'Bosh sahifa',
      nav_cars: 'Avtomobillar',
      nav_brands: 'Brendlar',
      nav_limited: 'Limited Edition',
      nav_compare: 'Taqqoslash',
      nav_about: 'Biz haqimizda',
      nav_contact: 'Aloqa',
      hero_eyebrow: 'LUXURY AUTO FLAGSHIP SHOWROOM',
      hero_subtitle: 'Premium avtomobillarni eng qulay narxlarda kashf eting.',
      hero_btn_view: 'Avtomobillarni ko‘rish',
      hero_btn_details: 'Batafsil ma\'lumot',
      stat_models: 'Sertifikatlangan modellar',
      stat_brands: 'Global & GM brendlar',
      stat_limited: 'Limited Edition',
      stat_concierge: 'VIP Konsyerj',
      brands_kicker: 'RASMIY HAMKOR BRENDLAR',
      brands_title: 'Afsonaviy Avtomobil Markalari',
      brands_show_all: 'Barcha 240 ta modelni ko‘rish',
      limited_kicker: 'EKSKLYUZIV KOLLEKSIYA',
      limited_title: 'Limited Edition — 5 Ta Noyob Giperkar',
      limited_subtitle: 'Dunyodagi eng kamyob va nufuzli avtomobillar kolleksiyasi faqat Luxury Auto mijozlari uchun.',
      promo_kicker: 'MAVSUMIY MAXSUS TAKLIF',
      promo_title: 'Tanlangan Premium Modellarga 18% gacha Chegirma',
      promo_desc: 'BMW, Mercedes-Benz, Audi, Lexus va Chevrolet modellarida maxsus narxlar va bepul yetkazib berish xizmati.',
      promo_btn: 'Chegirmadagi avtomobillar',
      featured_kicker: 'TANLANGAN PREMIUM MODELLAR',
      featured_title: 'Premium Avtomobillar Karuseli',
      catalog_kicker: 'TO‘LIQ AVTOMOBIL KATALOGI',
      catalog_title: '240 Ta Sertifikatlangan Avtomobil',
      search_placeholder: 'Model, marka yoki dvigatel bo\'yicha qidirish...',
      tab_all: 'Barchasi',
      tab_newest: 'Eng yangi',
      tab_popular: 'Eng mashhur',
      tab_discount: 'Chegirmada',
      tab_featured: 'Tavsiya etilgan',
      filter_brand: 'Marka',
      filter_year: 'Yil',
      filter_fuel: 'Yoqilg‘i',
      filter_trans: 'Transmissiya',
      filter_color: 'Rang',
      filter_sort: 'Saralash',
      filter_category: 'Kategoriya',
      filter_max_price: 'Maksimal narx:',
      opt_all: 'Barchasi',
      opt_all_brands: 'Barcha markalar (240)',
      sort_default: 'Tavsiya etilgan',
      sort_price_asc: 'Narx: arzondan qimmatga',
      sort_price_desc: 'Narx: qimmatdan arzonga',
      sort_newest: 'Eng yangi yillar',
      sort_rating: 'Eng yuqori reyting',
      sort_hp: 'Eng kuchli dvigatel',
      btn_reset: 'Tozalash',
      btn_details: 'Batafsil',
      btn_add_cart: 'Savatchaga',
      btn_in_cart: 'Savatchada',
      btn_order_now: 'Buyurtma berish',
      btn_compare: 'Taqqoslash',
      btn_favorite: 'Sevimli',
      recent_kicker: 'OXIRGI KO‘RILGANLAR',
      recent_title: 'Yaqinda Ko‘rgan Avtomobillaringiz',
      btn_clear_history: 'Tarixni tozalash',
      compare_kicker: 'TEXNIK TAQQOSLASH TIZIMI',
      compare_title: 'Avtomobillarni Yonma-Yon Taqqoslash (2–4 ta)',
      compare_subtitle: 'Katalogdan 2 tadan 4 tagacha avtomobilni tanlab, ularning narxi, dvigateli va dinamikasini taqqoslang.',
      btn_clear_compare: 'Taqqoslashni tozalash',
      compare_open_btn: 'Taqqoslash jadvali',
      about_kicker: 'BIZ HAQIMIZDA',
      about_title: 'Luxury Auto — O‘zbekistondagi №1 Premium Avtosalon',
      about_desc: 'Biz dunyoning yetakchi avtomobil ishlab chiqaruvchilari va mahalliy GM Uzbekistan modellarini rasmiy kafolat, shaffof texnik tarix va VIP konsyerj xizmati bilan taqdim etamiz.',
      about_f1_t: '100% Real Texnik Ma\'lumot',
      about_f1_d: 'Har bir avtomobilning dvigateli, ot kuchi va dinamikasi rasmiy spetsifikatsiyaga mos.',
      about_f2_t: 'Xalqaro Yetkazib Berish',
      about_f2_d: 'Toshkent va barcha viloyatlarga sug‘urtalangan yopiq avtovozlarda yetkazib berish.',
      about_f3_t: 'Limited Edition Konsyerj',
      about_f3_d: 'Noyob giperkarlar va individual komplektatsiyalar uchun shaxsiy menejer.',
      about_f4_t: 'Tezkor Demo Bronlash',
      about_f4_d: 'Savatcha orqali bir necha soniyada buyurtma va test-drayv so‘rovini qoldiring.',
      about_showroom_title: 'Toshkent Flagman Show-Room',
      about_showroom_desc: 'Amir Temur shoh ko‘chasi, 108-uy, Toshkent. Har kuni 09:00 dan 21:00 gacha ochiq.',
      about_m1_l: 'Mavjud avtomobillar',
      about_m2_l: 'Mijozlar bahosi',
      about_m3_l: 'Kafolat muddati',
      about_m4_l: 'VIP Yordam',
      contact_kicker: 'ALOQA MARKAZI',
      contact_title: 'Shaxsiy Maslahat & Test-Drayv',
      contact_info_title: 'Bog‘lanish Ma\'lumotlari',
      contact_hours: 'Dushanba – Yakshanba: 09:00 – 21:00',
      contact_form_title: 'Xabar Yuborish',
      contact_msg_ph: 'Qaysi avtomobil sizni qiziqtirmoqda?',
      contact_send_btn: 'So‘rov yuborish',
      form_name: 'Ism',
      form_phone: 'Telefon',
      form_email: 'Elektron pochta',
      form_selected_car: 'Tanlangan avtomobil',
      form_note: 'Izoh',
      order_title: 'Buyurtma Rasmiylashtirish',
      order_subtitle: 'Demo rejim: ma\'lumotlar serverga yuborilmaydi, brauzeringizda saqlanadi.',
      order_note_ph: 'Rang, yetkazib berish yoki test-drayv bo\'yicha izoh...',
      order_submit_btn: 'Buyurtmani tasdiqlash',
      fav_title: 'Sevimli Avtomobillar',
      btn_clear_fav: 'Sevimlilarni tozalash',
      cart_title: 'Savatcha',
      cart_total: 'Umumiy summa:',
      cart_checkout: 'Buyurtma rasmiylashtirish',
      footer_about: 'LUXURY AUTO — eng nufuzli avtomobil brendlari, O‘zbekiston GM modellari va noyob Limited Edition giperkarlarning yagona premium platformasi.',
      footer_links_title: 'Tezkor Havolalar',
      footer_brands_title: 'Avtomobil Markalari',
      footer_contact_title: 'Aloqa & Yangiliklar',
      newsletter_ph: 'Emailingizni kiriting...',
      newsletter_btn: 'Obuna',
      footer_copy: '© 2026 LUXURY AUTO. Barcha huquqlar himoyalangan.',
      footer_demo_note: 'Frontend Demo Marketplace • LocalStorage Powered',
      // Dynamic strings
      showing_count: 'Ko‘rsatilmoqda: {shown} / {total} ta avtomobil',
      empty_title: 'Hech qanday avtomobil topilmadi',
      empty_desc: 'Qidiruv so‘rovini o‘zgartiring yoki filtrlarni tozalab qayta urinib ko‘ring.',
      stock_in: 'Mavjud',
      stock_limited: 'Eksklyuziv',
      spec_year: 'Yil',
      spec_engine: 'Dvigatel',
      spec_hp: 'Ot kuchi',
      spec_fuel: 'Yoqilg‘i',
      spec_trans: 'Transmissiya',
      spec_speed: 'Maks. tezlik',
      spec_accel: '0–100 km/h',
      spec_mileage: 'Yurgan masofasi',
      spec_color: 'Rangi',
      spec_category: 'Kategoriya',
      spec_price: 'Narxi',
      compare_empty_title: 'Taqqoslash ro‘yxati bo‘sh',
      compare_empty_desc: 'Avtomobil kartalaridagi taqqoslash tugmasini bosib 2 tadan 4 tagacha model tanlang.',
      compare_need_two: 'Yonma-yon taqqoslash uchun yana kamida {n} ta avtomobil tanlang.',
      compare_bar_text: 'Taqqoslashda: {count}/4 ta avtomobil',
      compare_limit: 'Maksimum 4 ta avtomobilni taqqoslash mumkin!',
      fav_empty: 'Sevimlilar ro‘yxati hozircha bo‘sh.',
      cart_empty: 'Savatchangiz bo‘sh. Katalogdan avtomobil qo‘shing.',
      toast_fav_add: 'Sevimlilarga qo‘shildi',
      toast_fav_rem: 'Sevimlilardan olib tashlandi',
      toast_cart_add: 'Savatchaga qo‘shildi',
      toast_cart_rem: 'Savatchadan o‘chirildi',
      toast_comp_add: 'Taqqoslashga qo‘shildi',
      toast_comp_rem: 'Taqqoslashdan o‘chirildi',
      toast_order_ok: 'Demo buyurtmangiz muvaffaqiyatli qabul qilindi! Menejerimiz tez orada bog‘lanadi.',
      toast_contact_ok: 'Xabaringiz demo rejimda muvaffaqiyatli yuborildi!',
      toast_news_ok: 'Yangiliklarga muvaffaqiyatli obuna bo‘ldingiz!',
      toast_err_form: 'Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.',
      profile_title: 'Mijoz Profili (Demo)',
      profile_orders: 'Demo Buyurtmalar Tarixi',
      profile_no_orders: 'Hozircha buyurtmalar yo‘q.',
      remove_label: 'O‘chirish',
      models_suffix: 'model',
      hp_unit: 'ot kuchi',
      kmh_unit: 'km/soat',
      sec_unit: 'sek',
      km_unit: 'km'
    },
    ru: {
      nav_home: 'Главная',
      nav_cars: 'Автомобили',
      nav_brands: 'Бренды',
      nav_limited: 'Limited Edition',
      nav_compare: 'Сравнение',
      nav_about: 'О нас',
      nav_contact: 'Контакты',
      hero_eyebrow: 'LUXURY AUTO FLAGSHIP SHOWROOM',
      hero_subtitle: 'Откройте для себя премиальные автомобили по самым выгодным ценам.',
      hero_btn_view: 'Смотреть автомобили',
      hero_btn_details: 'Подробнее',
      stat_models: 'Сертифицированных моделей',
      stat_brands: 'Мировых и GM брендов',
      stat_limited: 'Limited Edition',
      stat_concierge: 'VIP Консьерж',
      brands_kicker: 'ОФИЦИАЛЬНЫЕ БРЕНДЫ',
      brands_title: 'Легендарные Марки Автомобилей',
      brands_show_all: 'Показать все 240 моделей',
      limited_kicker: 'ЭКСКЛЮЗИВНАЯ КОЛЛЕКЦИЯ',
      limited_title: 'Limited Edition — 5 Редких Гиперкаров',
      limited_subtitle: 'Коллекция самых редких и престижных автомобилей мира для клиентов Luxury Auto.',
      promo_kicker: 'СЕЗОННОЕ СПЕЦПРЕДЛОЖЕНИЕ',
      promo_title: 'Скидки до 18% на Избранные Премиум Модели',
      promo_desc: 'Специальные цены на модели BMW, Mercedes-Benz, Audi, Lexus и Chevrolet с бесплатной доставкой.',
      promo_btn: 'Автомобили со скидкой',
      featured_kicker: 'ИЗБРАННЫЕ ПРЕМИУМ МОДЕЛИ',
      featured_title: 'Карусель Премиум Автомобилей',
      catalog_kicker: 'ПОЛНЫЙ КАТАЛОГ АВТОМОБИЛЕЙ',
      catalog_title: '240 Сертифицированных Автомобилей',
      search_placeholder: 'Поиск по модели, марке или двигателю...',
      tab_all: 'Все',
      tab_newest: 'Новинки',
      tab_popular: 'Популярные',
      tab_discount: 'Со скидкой',
      tab_featured: 'Рекомендуемые',
      filter_brand: 'Марка',
      filter_year: 'Год',
      filter_fuel: 'Топливо',
      filter_trans: 'Трансмиссия',
      filter_color: 'Цвет',
      filter_sort: 'Сортировка',
      filter_category: 'Категория',
      filter_max_price: 'Макс. цена:',
      opt_all: 'Все',
      opt_all_brands: 'Все марки (240)',
      sort_default: 'Рекомендуемые',
      sort_price_asc: 'Цена: по возрастанию',
      sort_price_desc: 'Цена: по убыванию',
      sort_newest: 'Сначала новые',
      sort_rating: 'Высший рейтинг',
      sort_hp: 'Мощнейший двигатель',
      btn_reset: 'Сбросить',
      btn_details: 'Подробнее',
      btn_add_cart: 'В корзину',
      btn_in_cart: 'В корзине',
      btn_order_now: 'Заказать',
      btn_compare: 'Сравнить',
      btn_favorite: 'В избранное',
      recent_kicker: 'НЕДАВНО ПРОСМОТРЕННЫЕ',
      recent_title: 'Вы Недавно Смотрели',
      btn_clear_history: 'Очистить историю',
      compare_kicker: 'ТЕХНИЧЕСКОЕ СРАВНЕНИЕ',
      compare_title: 'Сравнение Автомобилей (2–4 авто)',
      compare_subtitle: 'Выберите от 2 до 4 автомобилей из каталога для сравнения характеристик и стоимости.',
      btn_clear_compare: 'Очистить сравнение',
      compare_open_btn: 'Таблица сравнения',
      about_kicker: 'О КОМПАНИИ',
      about_title: 'Luxury Auto — Премиальный Автосалон №1 в Узбекистане',
      about_desc: 'Мы предлагаем автомобили ведущих мировых брендов и модели GM Uzbekistan с официальной гарантией, прозрачной историей и VIP-консьержем.',
      about_f1_t: '100% Реальные Характеристики',
      about_f1_d: 'Двигатель, мощность и динамика каждой модели соответствуют заводским данным.',
      about_f2_t: 'Международная Доставка',
      about_f2_d: 'Доставка крытыми автовозами в Ташкент и все регионы со страховкой.',
      about_f3_t: 'Консьерж Limited Edition',
      about_f3_d: 'Персональный менеджер для редких гиперкаров и индивидуальных заказов.',
      about_f4_t: 'Быстрое Демо Бронирование',
      about_f4_d: 'Оформите заявку на покупку или тест-драйв за пару кликов через корзину.',
      about_showroom_title: 'Флагманский Шоурум в Ташкенте',
      about_showroom_desc: 'Проспект Амира Темура, 108, Ташкент. Ежедневно с 09:00 до 21:00.',
      about_m1_l: 'Автомобилей в наличии',
      about_m2_l: 'Оценка клиентов',
      about_m3_l: 'Гарантия',
      about_m4_l: 'VIP Поддержка',
      contact_kicker: 'КОНТАКТ-ЦЕНТР',
      contact_title: 'Персональная Консультация и Тест-Драйв',
      contact_info_title: 'Контактная Информация',
      contact_hours: 'Понедельник – Воскресенье: 09:00 – 21:00',
      contact_form_title: 'Отправить Сообщение',
      contact_msg_ph: 'Какой автомобиль вас интересует?',
      contact_send_btn: 'Отправить заявку',
      form_name: 'Имя',
      form_phone: 'Телефон',
      form_email: 'Электронная почта',
      form_selected_car: 'Выбранный автомобиль',
      form_note: 'Комментарий',
      order_title: 'Оформление Заказа',
      order_subtitle: 'Демо-режим: данные не отправляются на сервер и сохраняются локально.',
      order_note_ph: 'Пожелания по цвету, доставке или тест-драйву...',
      order_submit_btn: 'Подтвердить заказ',
      fav_title: 'Избранные Автомобили',
      btn_clear_fav: 'Очистить избранное',
      cart_title: 'Корзина',
      cart_total: 'Итого:',
      cart_checkout: 'Оформить заказ',
      footer_about: 'LUXURY AUTO — единая премиальная платформа мировых автобрендов, моделей GM Uzbekistan и эксклюзивных гиперкаров Limited Edition.',
      footer_links_title: 'Быстрые Ссылки',
      footer_brands_title: 'Марки Автомобилей',
      footer_contact_title: 'Контакты и Новости',
      newsletter_ph: 'Введите ваш email...',
      newsletter_btn: 'Подписаться',
      footer_copy: '© 2026 LUXURY AUTO. Все права защищены.',
      footer_demo_note: 'Frontend Demo Marketplace • LocalStorage Powered',
      showing_count: 'Показано: {shown} из {total} автомобилей',
      empty_title: 'Автомобили не найдены',
      empty_desc: 'Измените параметры поиска или сбросьте фильтры.',
      stock_in: 'В наличии',
      stock_limited: 'Эксклюзив',
      spec_year: 'Год',
      spec_engine: 'Двигатель',
      spec_hp: 'Мощность',
      spec_fuel: 'Топливо',
      spec_trans: 'Трансмиссия',
      spec_speed: 'Макс. скорость',
      spec_accel: 'Разгон 0–100',
      spec_mileage: 'Пробег',
      spec_color: 'Цвет',
      spec_category: 'Категория',
      spec_price: 'Цена',
      compare_empty_title: 'Список сравнения пуст',
      compare_empty_desc: 'Нажмите кнопку сравнения на карточках, чтобы выбрать от 2 до 4 автомобилей.',
      compare_need_two: 'Выберите ещё минимум {n} авто для сравнения.',
      compare_bar_text: 'В сравнении: {count}/4 авто',
      compare_limit: 'Можно сравнивать максимум 4 автомобиля!',
      fav_empty: 'Список избранного пока пуст.',
      cart_empty: 'Корзина пуста. Добавьте автомобиль из каталога.',
      toast_fav_add: 'Добавлено в избранное',
      toast_fav_rem: 'Удалено из избранного',
      toast_cart_add: 'Добавлено в корзину',
      toast_cart_rem: 'Удалено из корзины',
      toast_comp_add: 'Добавлено к сравнению',
      toast_comp_rem: 'Убрано из сравнения',
      toast_order_ok: 'Демо-заказ успешно оформлен! Наш менеджер свяжется с вами в ближайшее время.',
      toast_contact_ok: 'Ваше сообщение успешно отправлено (демо-режим)!',
      toast_news_ok: 'Вы успешно подписались на новости!',
      toast_err_form: 'Пожалуйста, корректно заполните все обязательные поля.',
      profile_title: 'Профиль Клиента (Демо)',
      profile_orders: 'История Демо-Заказов',
      profile_no_orders: 'Заказов пока нет.',
      remove_label: 'Удалить',
      models_suffix: 'мод.',
      hp_unit: 'л.с.',
      kmh_unit: 'км/ч',
      sec_unit: 'сек',
      km_unit: 'км'
    },
    en: {
      nav_home: 'Home',
      nav_cars: 'Vehicles',
      nav_brands: 'Brands',
      nav_limited: 'Limited Edition',
      nav_compare: 'Compare',
      nav_about: 'About Us',
      nav_contact: 'Contact',
      hero_eyebrow: 'LUXURY AUTO FLAGSHIP SHOWROOM',
      hero_subtitle: 'Discover premium vehicles at the most privileged prices.',
      hero_btn_view: 'Explore Vehicles',
      hero_btn_details: 'Learn More',
      stat_models: 'Certified Models',
      stat_brands: 'Global & GM Brands',
      stat_limited: 'Limited Edition',
      stat_concierge: 'VIP Concierge',
      brands_kicker: 'OFFICIAL PARTNER BRANDS',
      brands_title: 'Iconic Automotive Marques',
      brands_show_all: 'View All 240 Vehicles',
      limited_kicker: 'EXCLUSIVE COLLECTION',
      limited_title: 'Limited Edition — 5 Rare Hypercars',
      limited_subtitle: 'The world’s rarest and most prestigious automobiles curated exclusively for Luxury Auto clients.',
      promo_kicker: 'SEASONAL PRIVILEGE OFFER',
      promo_title: 'Up to 18% Off Selected Luxury Models',
      promo_desc: 'Exclusive pricing on BMW, Mercedes-Benz, Audi, Lexus, and Chevrolet models with insured delivery.',
      promo_btn: 'View Discounted Cars',
      featured_kicker: 'CURATED PREMIUM SELECTION',
      featured_title: 'Featured Luxury Carousel',
      catalog_kicker: 'COMPLETE AUTOMOTIVE CATALOG',
      catalog_title: '240 Certified Luxury & Popular Vehicles',
      search_placeholder: 'Search by model, brand, or engine...',
      tab_all: 'All Vehicles',
      tab_newest: 'New Arrivals',
      tab_popular: 'Most Popular',
      tab_discount: 'On Sale',
      tab_featured: 'Featured',
      filter_brand: 'Brand',
      filter_year: 'Year',
      filter_fuel: 'Fuel Type',
      filter_trans: 'Transmission',
      filter_color: 'Color',
      filter_sort: 'Sort By',
      filter_category: 'Category',
      filter_max_price: 'Max Price:',
      opt_all: 'All',
      opt_all_brands: 'All Brands (240)',
      sort_default: 'Featured Order',
      sort_price_asc: 'Price: Low to High',
      sort_price_desc: 'Price: High to Low',
      sort_newest: 'Newest Year',
      sort_rating: 'Highest Rating',
      sort_hp: 'Highest Horsepower',
      btn_reset: 'Reset',
      btn_details: 'Details',
      btn_add_cart: 'Add to Cart',
      btn_in_cart: 'In Cart',
      btn_order_now: 'Order Now',
      btn_compare: 'Compare',
      btn_favorite: 'Favorite',
      recent_kicker: 'RECENTLY VIEWED',
      recent_title: 'Vehicles You Recently Inspected',
      btn_clear_history: 'Clear History',
      compare_kicker: 'TECHNICAL COMPARISON',
      compare_title: 'Side-by-Side Car Comparison (2–4 Cars)',
      compare_subtitle: 'Select 2 to 4 vehicles from the catalog to compare price, powertrain, and performance.',
      btn_clear_compare: 'Clear Compare',
      compare_open_btn: 'Comparison Table',
      about_kicker: 'ABOUT US',
      about_title: 'Luxury Auto — Uzbekistan’s #1 Premium Dealership',
      about_desc: 'We unite leading global luxury automakers and GM Uzbekistan models with verified specifications, warranty coverage, and VIP concierge care.',
      about_f1_t: '100% Authentic Specifications',
      about_f1_d: 'Every vehicle displays verified factory engine, horsepower, speed, and acceleration data.',
      about_f2_t: 'Insured Nationwide Delivery',
      about_f2_d: 'Enclosed carrier delivery across Tashkent and every region with full insurance.',
      about_f3_t: 'Limited Edition Concierge',
      about_f3_d: 'Dedicated specialist for bespoke hypercars and collector-grade allocations.',
      about_f4_t: 'Instant Demo Reservation',
      about_f4_d: 'Reserve a vehicle or schedule a private viewing in seconds through the cart.',
      about_showroom_title: 'Tashkent Flagship Showroom',
      about_showroom_desc: '108 Amir Temur Avenue, Tashkent. Open daily from 09:00 to 21:00.',
      about_m1_l: 'Vehicles Available',
      about_m2_l: 'Client Rating',
      about_m3_l: 'Warranty Coverage',
      about_m4_l: 'VIP Concierge',
      contact_kicker: 'CONCIERGE DESK',
      contact_title: 'Private Consultation & Test Drive',
      contact_info_title: 'Contact Information',
      contact_hours: 'Monday – Sunday: 09:00 – 21:00',
      contact_form_title: 'Send Inquiry',
      contact_msg_ph: 'Which vehicle are you interested in?',
      contact_send_btn: 'Submit Inquiry',
      form_name: 'Full Name',
      form_phone: 'Phone Number',
      form_email: 'Email Address',
      form_selected_car: 'Selected Vehicle',
      form_note: 'Message / Note',
      order_title: 'Complete Reservation',
      order_subtitle: 'Demo mode: orders are not sent to any backend and remain saved locally.',
      order_note_ph: 'Preferred color, delivery city, or test-drive notes...',
      order_submit_btn: 'Confirm Reservation',
      fav_title: 'Favorite Vehicles',
      btn_clear_fav: 'Clear Favorites',
      cart_title: 'Shopping Cart',
      cart_total: 'Total Amount:',
      cart_checkout: 'Proceed to Order',
      footer_about: 'LUXURY AUTO — the premier frontend automotive marketplace uniting global luxury marques, GM Uzbekistan, and Limited Edition hypercars.',
      footer_links_title: 'Quick Links',
      footer_brands_title: 'Vehicle Brands',
      footer_contact_title: 'Contact & Newsletter',
      newsletter_ph: 'Enter your email...',
      newsletter_btn: 'Subscribe',
      footer_copy: '© 2026 LUXURY AUTO. All rights reserved.',
      footer_demo_note: 'Frontend Demo Marketplace • LocalStorage Powered',
      showing_count: 'Showing {shown} of {total} vehicles',
      empty_title: 'No matching vehicles found',
      empty_desc: 'Try adjusting your search query or resetting the active filters.',
      stock_in: 'In Stock',
      stock_limited: 'Exclusive',
      spec_year: 'Year',
      spec_engine: 'Engine',
      spec_hp: 'Horsepower',
      spec_fuel: 'Fuel Type',
      spec_trans: 'Transmission',
      spec_speed: 'Top Speed',
      spec_accel: '0–100 km/h',
      spec_mileage: 'Mileage',
      spec_color: 'Exterior Color',
      spec_category: 'Category',
      spec_price: 'Price',
      compare_empty_title: 'Comparison list is empty',
      compare_empty_desc: 'Click the compare button on vehicle cards to select between 2 and 4 cars.',
      compare_need_two: 'Select at least {n} more vehicle(s) to view side-by-side comparison.',
      compare_bar_text: 'Comparing: {count}/4 vehicles',
      compare_limit: 'You can compare up to 4 vehicles at once!',
      fav_empty: 'Your favorites list is currently empty.',
      cart_empty: 'Your cart is empty. Add a vehicle from the catalog.',
      toast_fav_add: 'Added to Favorites',
      toast_fav_rem: 'Removed from Favorites',
      toast_cart_add: 'Added to Cart',
      toast_cart_rem: 'Removed from Cart',
      toast_comp_add: 'Added to Comparison',
      toast_comp_rem: 'Removed from Comparison',
      toast_order_ok: 'Demo order confirmed! Your inquiry has been saved locally.',
      toast_contact_ok: 'Your inquiry has been submitted in demo mode!',
      toast_news_ok: 'Subscribed to Luxury Auto updates!',
      toast_err_form: 'Please fill in all required fields accurately.',
      profile_title: 'Client Profile (Demo)',
      profile_orders: 'Demo Order History',
      profile_no_orders: 'No orders placed yet.',
      remove_label: 'Remove',
      models_suffix: 'models',
      hp_unit: 'hp',
      kmh_unit: 'km/h',
      sec_unit: 's',
      km_unit: 'km'
    }
  };

  // Value translations for dynamic car attributes
  const VALUE_TRANSLATIONS = {
    fuel: {
      uz: { Petrol: 'Benzin', Hybrid: 'Gibrid', Electric: 'Elektromobil', Diesel: 'Dizel', Hydrogen: 'Vodorod' },
      ru: { Petrol: 'Бензин', Hybrid: 'Гибрид', Electric: 'Электро', Diesel: 'Дизель', Hydrogen: 'Водород' },
      en: { Petrol: 'Petrol', Hybrid: 'Hybrid', Electric: 'Electric', Diesel: 'Diesel', Hydrogen: 'Hydrogen' }
    },
    color: {
      uz: { Black: 'Qora', White: 'Oq', Silver: 'Kumushrang', Gray: 'Kulrang', Blue: 'Ko‘k', Red: 'Qizil', Green: 'Yashil', Yellow: 'Sariq', Orange: 'Apelsin', Gold: 'Oltinrang', Purple: 'Binafsha', Bronze: 'Bronza' },
      ru: { Black: 'Чёрный', White: 'Белый', Silver: 'Серебристый', Gray: 'Серый', Blue: 'Синий', Red: 'Красный', Green: 'Зелёный', Yellow: 'Жёлтый', Orange: 'Оранжевый', Gold: 'Золотой', Purple: 'Фиолетовый', Bronze: 'Бронзовый' },
      en: { Black: 'Black', White: 'White', Silver: 'Silver', Gray: 'Gray', Blue: 'Blue', Red: 'Red', Green: 'Green', Yellow: 'Yellow', Orange: 'Orange', Gold: 'Gold', Purple: 'Purple', Bronze: 'Bronze' }
    }
  };

  function getCarDescription(car, lang) {
    const fuel = VALUE_TRANSLATIONS.fuel[lang][car.fuelType] || car.fuelType;
    const color = VALUE_TRANSLATIONS.color[lang][car.color] || car.color;
    if (lang === 'uz') {
      return `${car.year}-yilgi ${car.brand} ${car.model} — ${car.engine} (${car.horsepower} ot kuchi) kuchli agregati va ${car.transmission} transmissiyasi bilan jihozlangan ${color.toLowerCase()} rangli ${car.category} toifasidagi avtomobil. ${fuel} tizimi bilan 0–100 km/soat tezlanishga ${car.acceleration} soniyada erishadi, maksimal tezligi ${car.topSpeed} km/soatni tashkil etadi.`;
    }
    if (lang === 'ru') {
      return `${car.brand} ${car.model} ${car.year} года — ${car.category} в цвете «${color}», оснащённый двигателем ${car.engine} (${car.horsepower} л.с.) и коробкой передач ${car.transmission}. Тип топлива: ${fuel}. Разгон до 100 км/ч занимает ${car.acceleration} сек, максимальная скорость — ${car.topSpeed} км/ч.`;
    }
    return `The ${car.year} ${car.brand} ${car.model} in ${color} pairs a refined ${car.engine} (${car.horsepower} hp) powertrain with a ${car.transmission} gearbox. Running on ${fuel}, this ${car.category} accelerates from 0–100 km/h in ${car.acceleration} seconds and reaches a top speed of ${car.topSpeed} km/h.`;
  }

  // ========================================================================
  // APPLICATION STATE
  // ========================================================================
  const state = {
    lang: safeStorageGet(STORAGE_KEYS.LANG, 'uz'),
    theme: safeStorageGet(STORAGE_KEYS.THEME, 'dark'),
    favorites: safeStorageGet(STORAGE_KEYS.FAVORITES, []),
    cart: safeStorageGet(STORAGE_KEYS.CART, []),
    compare: safeStorageGet(STORAGE_KEYS.COMPARE, []),
    recent: safeStorageGet(STORAGE_KEYS.RECENT, []),
    orders: safeStorageGet(STORAGE_KEYS.ORDERS, []),
    filters: {
      search: '',
      brand: 'all',
      year: 'all',
      fuel: 'all',
      transmission: 'all',
      color: 'all',
      category: 'all',
      maxPrice: 4000000,
      collection: 'all',
      sort: 'default'
    },
    currentPage: 1,
    perPage: 12,
    heroIndex: 0,
    limitedIndex: 0,
    premiumIndex: 0,
    detailsCarId: null,
    detailsImgIndex: 0,
    orderSingleCarId: null
  };

  if (!['uz', 'ru', 'en'].includes(state.lang)) state.lang = 'uz';
  if (!['dark', 'light'].includes(state.theme)) state.theme = 'dark';

  // DOM Shortcuts
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const t = (key, vars = {}) => {
    let str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
    return str;
  };
  const formatUSD = (n) => '$' + Number(n).toLocaleString('en-US');

  // Toast Notification Helper
  function showToast(message, type = 'info') {
    const container = $('#toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    const iconColor = type === 'error' ? '#EF4444' : type === 'success' ? '#10B981' : '#D4AF37';
    el.innerHTML = `<span style="width:10px;height:10px;border-radius:50%;background:${iconColor};flex-shrink:0;"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const FALLBACK_ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'git-compare': '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    fuel: '<line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>'
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
      return;
    }
    $$('i[data-lucide]').forEach((el) => {
      const name = el.getAttribute('data-lucide');
      const body = FALLBACK_ICONS[name];
      if (!body) return;
      const w = el.getAttribute('width') || '18';
      const h = el.getAttribute('height') || '18';
      const fill = el.getAttribute('fill') || 'none';
      el.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    });
  }

  // Attach global fallback handler for images
  window.__luxuryImgFallback = function (img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = FALLBACK_CAR_IMAGE;
  };

  // ========================================================================
  // THEME & LANGUAGE
  // ========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    safeStorageSet(STORAGE_KEYS.THEME, theme);
    const btn = $('#themeToggleBtn');
    if (btn) {
      btn.innerHTML = theme === 'dark'
        ? '<i data-lucide="sun" width="18" height="18"></i>'
        : '<i data-lucide="moon" width="18" height="18"></i>';
      refreshIcons();
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    safeStorageSet(STORAGE_KEYS.LANG, lang);

    $$('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[lang] && I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (I18N[lang] && I18N[lang][key]) {
        el.placeholder = I18N[lang][key];
      }
    });

    populateFilterDropdowns();
    renderBrandsSection();
    renderLimitedSection();
    renderPremiumCarousel();
    renderCatalog();
    renderRecentlyViewed();
    renderCompareSection();
    renderFavoritesDrawer();
    renderCartDrawer();
    if (state.detailsCarId) openCarDetails(state.detailsCarId, false);
    refreshIcons();
  }

  // ========================================================================
  // HERO CAROUSEL (Auto-slide + Arrows + Dots + Touch Swipe)
  // ========================================================================
  const HERO_CARS = [
    CARS_CATALOG.find((c) => c.brand === 'Limited Edition' && c.model.includes('Bugatti')) || CARS_CATALOG[235],
    CARS_CATALOG.find((c) => c.brand === 'BMW' && c.model.includes('M5')) || CARS_CATALOG[5],
    CARS_CATALOG.find((c) => c.brand === 'Mercedes-Benz' && c.model.includes('G 63')) || CARS_CATALOG[88],
    CARS_CATALOG.find((c) => c.brand === 'Audi' && c.model.includes('RS 6')) || CARS_CATALOG[114],
    CARS_CATALOG.find((c) => c.brand === 'Limited Edition' && c.model.includes('Ferrari')) || CARS_CATALOG[236]
  ];

  let heroTimer = null;

  function renderHeroCarousel() {
    const container = $('#heroCarousel');
    const dots = $('#heroDots');
    const caption = $('#heroCaption');
    if (!container || !dots) return;

    container.innerHTML = HERO_CARS.map(
      (car, idx) => `
      <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}">
        <img src="${car.images[0]}" alt="${escapeHtml(car.brand + ' ' + car.model)}" onerror="window.__luxuryImgFallback(this)">
      </div>`
    ).join('');

    dots.innerHTML = HERO_CARS.map(
      (_, idx) => `<button type="button" class="carousel-dot ${idx === state.heroIndex ? 'active' : ''}" data-hero-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
    ).join('');

    if (caption) {
      const activeCar = HERO_CARS[state.heroIndex];
      caption.innerHTML = `<span>${escapeHtml(activeCar.brand)} ${escapeHtml(activeCar.model)}</span><strong style="color:#D4AF37;font-family:'JetBrains Mono',monospace;">${formatUSD(activeCar.price)}</strong>`;
    }

    dots.querySelectorAll('[data-hero-dot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setHeroSlide(Number(btn.dataset.heroDot));
      });
    });
  }

  function setHeroSlide(idx) {
    state.heroIndex = (idx + HERO_CARS.length) % HERO_CARS.length;
    const slides = $$('#heroCarousel .hero-slide');
    const dots = $$('#heroDots .carousel-dot');
    slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
    const caption = $('#heroCaption');
    if (caption) {
      const activeCar = HERO_CARS[state.heroIndex];
      caption.innerHTML = `<span>${escapeHtml(activeCar.brand)} ${escapeHtml(activeCar.model)}</span><strong style="color:#D4AF37;font-family:'JetBrains Mono',monospace;">${formatUSD(activeCar.price)}</strong>`;
    }
    resetHeroAutoplay();
  }

  function resetHeroAutoplay() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(state.heroIndex + 1), 5200);
  }

  // ========================================================================
  // BRANDS SECTION
  // ========================================================================
  const BRAND_CARDS = [
    { key: 'BMW', label: 'BMW', count: 50, svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><path d="M12 3a9 9 0 0 1 9 9h-9V3z" fill="currentColor" fill-opacity="0.25"/></svg>' },
    { key: 'Mercedes-Benz', label: 'Mercedes-Benz', count: 50, svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v9l7.5 4.5M12 12L4.5 16.5"/></svg>' },
    { key: 'Audi', label: 'Audi', count: 50, svg: '<svg viewBox="0 0 36 16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="7" cy="8" r="4.5"/><circle cx="14.5" cy="8" r="4.5"/><circle cx="22" cy="8" r="4.5"/><circle cx="29" cy="8" r="4.5"/></svg>' },
    { key: 'Toyota', label: 'Toyota', count: 50, svg: '<svg viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="9" rx="10" ry="7"/><ellipse cx="12" cy="9" rx="3.2" ry="6.6"/><ellipse cx="12" cy="6.2" rx="6.6" ry="2.6"/></svg>' },
    { key: 'Lexus', label: 'Lexus', count: 20, svg: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="10" rx="10" ry="7.5"/><path d="M10.5 5.5L7.5 14h8"/></svg>' },
    { key: 'Chevrolet', label: 'GM Uzbekistan', count: 15, svg: '<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h5V3.5h8V6h5l-2 4h-3v2.5H8V10H1l2-4z"/></svg>' },
    { key: 'Limited Edition', label: 'Limited Edition', count: 5, svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20"/></svg>' }
  ];

  function renderBrandsSection() {
    const grid = $('#brandsGrid');
    if (!grid) return;
    grid.innerHTML = BRAND_CARDS.map(
      (b) => `
      <button type="button" class="brand-card ${state.filters.brand === b.key ? 'active' : ''}" data-brand-select="${b.key}">
        <div class="brand-emblem">${b.svg}</div>
        <span class="brand-name">${b.label}</span>
        <span class="brand-count">${b.count} ${t('models_suffix')}</span>
      </button>`
    ).join('');

    grid.querySelectorAll('[data-brand-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = btn.dataset.brandSelect;
        state.filters.brand = state.filters.brand === b ? 'all' : b;
        state.currentPage = 1;
        $('#brandFilter').value = state.filters.brand;
        renderBrandsSection();
        renderCatalog();
        $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ========================================================================
  // LIMITED EDITION (5 EXCLUSIVE HYPERCARS)
  // ========================================================================
  const LIMITED_CARS = CARS_CATALOG.filter((c) => c.brand === 'Limited Edition');

  function renderLimitedSection() {
    const showcase = $('#limitedShowcase');
    const thumbs = $('#limitedThumbs');
    if (!showcase || !thumbs || LIMITED_CARS.length === 0) return;

    const car = LIMITED_CARS[state.limitedIndex];
    const inFav = state.favorites.includes(car.id);
    const inComp = state.compare.includes(car.id);

    showcase.innerHTML = `
      <article class="limited-carousel-card">
        <div class="limited-media">
          <img src="${car.images[0]}" alt="${escapeHtml(car.model)}" loading="lazy" onerror="window.__luxuryImgFallback(this)">
          <div class="card-badges">
            <span class="badge-pill badge-limited">LIMITED EDITION • #${state.limitedIndex + 1}/5</span>
            <span class="badge-pill badge-year">${car.year}</span>
          </div>
        </div>
        <div class="limited-info">
          <div class="car-brand-tag">${escapeHtml(car.brand)}</div>
          <h3 style="font-family:'Cinzel',Georgia,serif;font-size:1.75rem;line-height:1.2;">${escapeHtml(car.model)}</h3>
          <p style="color:var(--text-muted-light);font-size:0.93rem;line-height:1.65;">${escapeHtml(getCarDescription(car, state.lang))}</p>

          <div class="limited-specs-row">
            <div class="limited-spec-box">
              <span>${t('spec_hp')}</span>
              <strong>${car.horsepower} ${t('hp_unit')}</strong>
            </div>
            <div class="limited-spec-box">
              <span>${t('spec_accel')}</span>
              <strong>${car.acceleration} ${t('sec_unit')}</strong>
            </div>
            <div class="limited-spec-box">
              <span>${t('spec_speed')}</span>
              <strong>${car.topSpeed} ${t('kmh_unit')}</strong>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div>
              <span style="font-size:0.75rem;color:var(--text-muted-light);display:block;">${t('spec_price')}</span>
              <strong style="font-family:'JetBrains Mono',monospace;font-size:1.65rem;color:var(--accent);">${formatUSD(car.price)}</strong>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-gold btn-sm" data-action="details" data-id="${car.id}">${t('btn_details')}</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="cart" data-id="${car.id}">${t('btn_add_cart')}</button>
              <button type="button" class="icon-action-btn ${inFav ? 'active' : ''}" data-action="fav" data-id="${car.id}" aria-label="Favorite"><i data-lucide="heart" width="16" height="16"></i></button>
              <button type="button" class="icon-action-btn ${inComp ? 'active' : ''}" data-action="compare" data-id="${car.id}" aria-label="Compare"><i data-lucide="git-compare" width="16" height="16"></i></button>
            </div>
          </div>
        </div>
      </article>
    `;

    thumbs.innerHTML = LIMITED_CARS.map(
      (lc, idx) => `
      <button type="button" class="limited-thumb-card ${idx === state.limitedIndex ? 'active' : ''}" data-limited-idx="${idx}">
        <img src="${lc.images[0]}" alt="${escapeHtml(lc.model)}" loading="lazy" onerror="window.__luxuryImgFallback(this)">
        <div class="lt-brand">${formatUSD(lc.price)}</div>
        <div class="lt-model">${escapeHtml(lc.model)}</div>
      </button>`
    ).join('');

    thumbs.querySelectorAll('[data-limited-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.limitedIndex = Number(btn.dataset.limitedIdx);
        renderLimitedSection();
        refreshIcons();
      });
    });
  }

  // ========================================================================
  // PREMIUM FEATURED CAROUSEL
  // ========================================================================
  const PREMIUM_CAROUSEL_CARS = [
    CARS_CATALOG[1],   // BMW M3 Comp
    CARS_CATALOG[68],  // AMG GT 63 S
    CARS_CATALOG[114], // Audi RS6
    CARS_CATALOG[179], // Toyota LC 300 GR Sport
    CARS_CATALOG[218], // Lexus LC 500
    CARS_CATALOG[224], // Chevrolet Malibu 2 Turbo
    CARS_CATALOG[5],   // BMW M5 G90
    CARS_CATALOG[88],  // AMG G63
    CARS_CATALOG[147]  // Audi RS e-tron GT
  ].filter(Boolean);

  let premiumAutoTimer = null;

  function getPremiumPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1280) return 2;
    return 3;
  }

  function renderPremiumCarousel() {
    const track = $('#premiumCarouselTrack');
    const dots = $('#premiumDots');
    if (!track || !dots) return;

    track.innerHTML = PREMIUM_CAROUSEL_CARS.map((car) => buildCarCardHTML(car)).join('');
    updatePremiumCarouselPosition();
  }

  function updatePremiumCarouselPosition() {
    const track = $('#premiumCarouselTrack');
    const dots = $('#premiumDots');
    if (!track || !dots) return;
    const perView = getPremiumPerView();
    const maxIdx = Math.max(0, PREMIUM_CAROUSEL_CARS.length - perView);
    if (state.premiumIndex > maxIdx) state.premiumIndex = 0;

    const firstCard = track.querySelector('.car-card');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 360;
    const offset = state.premiumIndex * (cardWidth + 20);
    track.style.transform = `translateX(-${offset}px)`;

    const pages = maxIdx + 1;
    dots.innerHTML = Array.from({ length: pages }, (_, i) =>
      `<button type="button" class="carousel-dot ${i === state.premiumIndex ? 'active' : ''}" data-prem-dot="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join('');

    dots.querySelectorAll('[data-prem-dot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.premiumIndex = Number(btn.dataset.premDot);
        updatePremiumCarouselPosition();
        resetPremiumAutoplay();
      });
    });
  }

  function resetPremiumAutoplay() {
    if (premiumAutoTimer) clearInterval(premiumAutoTimer);
    premiumAutoTimer = setInterval(() => {
      const maxIdx = Math.max(0, PREMIUM_CAROUSEL_CARS.length - getPremiumPerView());
      state.premiumIndex = state.premiumIndex >= maxIdx ? 0 : state.premiumIndex + 1;
      updatePremiumCarouselPosition();
    }, 4500);
  }

  // ========================================================================
  // CATALOG FILTERING, SORTING & PAGINATION
  // ========================================================================
  function populateFilterDropdowns() {
    const years = [...new Set(CARS_CATALOG.map((c) => c.year))].sort((a, b) => b - a);
    const fuels = [...new Set(CARS_CATALOG.map((c) => c.fuelType))].sort();
    const trans = [...new Set(CARS_CATALOG.map((c) => c.transmission))].sort();
    const colors = [...new Set(CARS_CATALOG.map((c) => c.color))].sort();
    const cats = [...new Set(CARS_CATALOG.map((c) => c.category))].sort();

    fillSelect('#yearFilter', years, state.filters.year);
    fillSelect('#fuelFilter', fuels, state.filters.fuel, (v) => VALUE_TRANSLATIONS.fuel[state.lang][v] || v);
    fillSelect('#transmissionFilter', trans, state.filters.transmission);
    fillSelect('#colorFilter', colors, state.filters.color, (v) => VALUE_TRANSLATIONS.color[state.lang][v] || v);
    fillSelect('#categoryFilter', cats, state.filters.category);
  }

  function fillSelect(selector, values, currentVal, labelFn = (v) => v) {
    const sel = $(selector);
    if (!sel) return;
    sel.innerHTML = `<option value="all">${t('opt_all')}</option>` +
      values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(labelFn(v))}</option>`).join('');
    sel.value = currentVal;
  }

  function getFilteredCars() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();

    let list = CARS_CATALOG.filter((car) => {
      if (f.brand !== 'all' && car.brand !== f.brand) return false;
      if (f.year !== 'all' && String(car.year) !== String(f.year)) return false;
      if (f.fuel !== 'all' && car.fuelType !== f.fuel) return false;
      if (f.transmission !== 'all' && car.transmission !== f.transmission) return false;
      if (f.color !== 'all' && car.color !== f.color) return false;
      if (f.category !== 'all' && car.category !== f.category) return false;
      if (car.price > f.maxPrice) return false;

      if (f.collection === 'newest' && car.year < 2025) return false;
      if (f.collection === 'popular' && car.rating < 4.92) return false;
      if (f.collection === 'discount' && car.discount <= 0) return false;
      if (f.collection === 'featured' && car.horsepower < 400 && car.brand !== 'Chevrolet') return false;

      if (q) {
        const hay = `${car.brand} ${car.model} ${car.engine} ${car.category} ${car.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (f.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => b.year - a.year || b.rating - a.rating);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.horsepower - a.horsepower);
        break;
      case 'hp':
        list.sort((a, b) => b.horsepower - a.horsepower);
        break;
      default:
        break;
    }
    return list;
  }

  function buildCarCardHTML(car) {
    const inFav = state.favorites.includes(car.id);
    const inComp = state.compare.includes(car.id);
    const inCart = state.cart.some((item) => item.id === car.id);
    const fuelLabel = VALUE_TRANSLATIONS.fuel[state.lang][car.fuelType] || car.fuelType;

    return `
      <article class="car-card" data-car-id="${car.id}">
        <div class="car-card-media" data-action="details" data-id="${car.id}">
          <img src="${car.images[0]}" alt="${escapeHtml(car.brand + ' ' + car.model)}" loading="lazy" onerror="window.__luxuryImgFallback(this)">
          <div class="card-badges">
            <span class="badge-pill badge-year">${car.year}</span>
            ${car.discount > 0 ? `<span class="badge-pill badge-discount">-${car.discount}%</span>` : ''}
            ${car.brand === 'Limited Edition' ? '<span class="badge-pill badge-limited">LIMITED</span>' : ''}
          </div>
          <div class="card-top-actions">
            <button type="button" class="card-circle-btn fav-btn ${inFav ? 'active' : ''}" data-action="fav" data-id="${car.id}" aria-label="${t('btn_favorite')}" title="${t('btn_favorite')}">
              <i data-lucide="heart" width="16" height="16"></i>
            </button>
            <button type="button" class="card-circle-btn ${inComp ? 'active' : ''}" data-action="compare" data-id="${car.id}" aria-label="${t('btn_compare')}" title="${t('btn_compare')}">
              <i data-lucide="git-compare" width="16" height="16"></i>
            </button>
          </div>
        </div>
        <div class="car-card-body">
          <div class="car-card-header">
            <div>
              <div class="car-brand-tag">${escapeHtml(car.brand)}</div>
              <h3 class="car-title" data-action="details" data-id="${car.id}">${escapeHtml(car.model)}</h3>
            </div>
            <div class="car-rating" title="Rating">
              <i data-lucide="star" width="14" height="14" fill="#FBBF24"></i>
              <span>${car.rating.toFixed(2).replace(/\.00$/, '.0')}</span>
            </div>
          </div>

          <div class="car-specs-mini">
            <div class="spec-mini-item" title="${escapeHtml(car.engine)}">
              <i data-lucide="gauge" width="14" height="14"></i>
              <span>${escapeHtml(car.engine)}</span>
            </div>
            <div class="spec-mini-item">
              <i data-lucide="fuel" width="14" height="14"></i>
              <span>${escapeHtml(fuelLabel)}</span>
            </div>
            <div class="spec-mini-item">
              <i data-lucide="zap" width="14" height="14"></i>
              <span>${car.horsepower} ${t('hp_unit')}</span>
            </div>
            <div class="spec-mini-item">
              <i data-lucide="timer" width="14" height="14"></i>
              <span>0–100: ${car.acceleration}${t('sec_unit')}</span>
            </div>
          </div>

          <div class="car-card-footer">
            <div class="car-price-row">
              <div>
                <span class="price-current">${formatUSD(car.price)}</span>
                ${car.discount > 0 ? `<span class="price-original">${formatUSD(car.originalPrice)}</span>` : ''}
              </div>
              <span class="stock-label">${car.inStock === 'Limited' ? t('stock_limited') : t('stock_in')}</span>
            </div>
            <div class="car-card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-action="details" data-id="${car.id}">
                <i data-lucide="eye" width="14" height="14"></i>
                <span>${t('btn_details')}</span>
              </button>
              <button type="button" class="btn ${inCart ? 'btn-outline' : 'btn-gold'} btn-sm" data-action="cart" data-id="${car.id}">
                <i data-lucide="shopping-bag" width="14" height="14"></i>
                <span>${inCart ? t('btn_in_cart') : t('btn_add_cart')}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const grid = $('#productsGrid');
    const pagination = $('#paginationBar');
    const countEl = $('#resultsCount');
    if (!grid || !pagination) return;

    const filtered = getFilteredCars();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.currentPage > totalPages) state.currentPage = 1;

    const start = (state.currentPage - 1) * state.perPage;
    const pageCars = filtered.slice(start, start + state.perPage);

    if (countEl) {
      countEl.innerHTML = t('showing_count', { shown: `<strong>${pageCars.length}</strong>`, total: `<strong>${total}</strong>` });
    }

    if (total === 0) {
      grid.innerHTML = `
        <div class="empty-state-box">
          <i data-lucide="search-x" width="44" height="44" style="color:var(--accent);margin:0 auto;"></i>
          <h3>${t('empty_title')}</h3>
          <p>${t('empty_desc')}</p>
          <button type="button" class="btn btn-gold btn-sm" id="emptyResetBtn">${t('btn_reset')}</button>
        </div>
      `;
      const emptyBtn = $('#emptyResetBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetAllFilters);
      pagination.innerHTML = '';
      refreshIcons();
      return;
    }

    grid.innerHTML = pageCars.map((car) => buildCarCardHTML(car)).join('');
    renderPagination(totalPages);
    refreshIcons();
  }

  function renderPagination(totalPages) {
    const bar = $('#paginationBar');
    if (!bar) return;
    if (totalPages <= 1) {
      bar.innerHTML = '';
      return;
    }

    const cur = state.currentPage;
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= cur - 2 && i <= cur + 2)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }

    let html = `<button type="button" class="page-btn" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>&laquo;</button>`;
    for (const p of pages) {
      if (p === '...') {
        html += `<span style="padding:0 6px;color:var(--text-muted-light);">...</span>`;
      } else {
        html += `<button type="button" class="page-btn ${p === cur ? 'active' : ''}" data-page="${p}">${p}</button>`;
      }
    }
    html += `<button type="button" class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? 'disabled' : ''}>&raquo;</button>`;
    bar.innerHTML = html;

    bar.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.dataset.page);
        if (p >= 1 && p <= totalPages) {
          state.currentPage = p;
          renderCatalog();
          $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function resetAllFilters() {
    state.filters = {
      search: '',
      brand: 'all',
      year: 'all',
      fuel: 'all',
      transmission: 'all',
      color: 'all',
      category: 'all',
      maxPrice: 4000000,
      collection: 'all',
      sort: 'default'
    };
    state.currentPage = 1;
    $('#searchInput').value = '';
    $('#searchClearBtn').classList.remove('visible');
    $('#brandFilter').value = 'all';
    $('#yearFilter').value = 'all';
    $('#fuelFilter').value = 'all';
    $('#transmissionFilter').value = 'all';
    $('#colorFilter').value = 'all';
    $('#categoryFilter').value = 'all';
    $('#sortSelect').value = 'default';
    $('#priceRangeSlider').value = 4000000;
    $('#maxPriceLabel').textContent = '$4,000,000';
    $$('.quick-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.collection === 'all'));
    renderBrandsSection();
    renderCatalog();
  }

  // ========================================================================
  // RECENTLY VIEWED
  // ========================================================================
  function trackRecentlyViewed(carId) {
    state.recent = [carId, ...state.recent.filter((id) => id !== carId)].slice(0, 4);
    safeStorageSet(STORAGE_KEYS.RECENT, state.recent);
    renderRecentlyViewed();
  }

  function renderRecentlyViewed() {
    const section = $('#recentlyViewedSection');
    const grid = $('#recentlyViewedGrid');
    if (!section || !grid) return;

    const cars = state.recent.map((id) => CARS_CATALOG.find((c) => c.id === id)).filter(Boolean);
    if (cars.length === 0) {
      section.style.display = 'none';
      return;
    }
    section.style.display = 'block';
    grid.innerHTML = cars.map((car) => buildCarCardHTML(car)).join('');
  }

  // ========================================================================
  // FAVORITES, COMPARE & SHOPPING CART ACTIONS
  // ========================================================================
  function updateHeaderBadges() {
    const favBadge = $('#favCountBadge');
    const cartBadge = $('#cartCountBadge');
    if (favBadge) {
      favBadge.textContent = String(state.favorites.length);
      favBadge.classList.toggle('is-empty', state.favorites.length === 0);
    }
    if (cartBadge) {
      const totalQty = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
      cartBadge.textContent = String(totalQty);
      cartBadge.classList.toggle('is-empty', totalQty === 0);
    }

    const bar = $('#compareFloatingBar');
    const barText = $('#compareBarText');
    if (bar && barText) {
      bar.classList.toggle('visible', state.compare.length > 0);
      barText.textContent = t('compare_bar_text', { count: state.compare.length });
    }
  }

  function toggleFavorite(carId) {
    const idx = state.favorites.indexOf(carId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast(t('toast_fav_rem'));
    } else {
      state.favorites.push(carId);
      showToast(t('toast_fav_add'), 'success');
    }
    safeStorageSet(STORAGE_KEYS.FAVORITES, state.favorites);
    syncAllViews();
  }

  function toggleCompare(carId) {
    const idx = state.compare.indexOf(carId);
    if (idx >= 0) {
      state.compare.splice(idx, 1);
      showToast(t('toast_comp_rem'));
    } else {
      if (state.compare.length >= 4) {
        showToast(t('compare_limit'), 'error');
        return;
      }
      state.compare.push(carId);
      showToast(t('toast_comp_add'), 'success');
    }
    safeStorageSet(STORAGE_KEYS.COMPARE, state.compare);
    syncAllViews();
  }

  function addToCart(carId) {
    const existing = state.cart.find((item) => item.id === carId);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      state.cart.push({ id: carId, qty: 1 });
    }
    safeStorageSet(STORAGE_KEYS.CART, state.cart);
    showToast(t('toast_cart_add'), 'success');
    syncAllViews();
  }

  function removeFromCart(carId) {
    state.cart = state.cart.filter((item) => item.id !== carId);
    safeStorageSet(STORAGE_KEYS.CART, state.cart);
    showToast(t('toast_cart_rem'));
    syncAllViews();
  }

  function syncAllViews() {
    updateHeaderBadges();
    renderCatalog();
    renderPremiumCarousel();
    renderLimitedSection();
    renderRecentlyViewed();
    renderCompareSection();
    renderFavoritesDrawer();
    renderCartDrawer();
    if (state.detailsCarId) openCarDetails(state.detailsCarId, false);
    refreshIcons();
  }

  // ========================================================================
  // COMPARISON TABLE RENDERER
  // ========================================================================
  function renderCompareSection() {
    const container = $('#compareContainer');
    if (!container) return;

    const cars = state.compare.map((id) => CARS_CATALOG.find((c) => c.id === id)).filter(Boolean);
    if (cars.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          <i data-lucide="git-compare" width="42" height="42" style="color:var(--accent);margin:0 auto;"></i>
          <h3>${t('compare_empty_title')}</h3>
          <p>${t('compare_empty_desc')}</p>
        </div>`;
      return;
    }

    const minPrice = Math.min(...cars.map((c) => c.price));
    const maxHp = Math.max(...cars.map((c) => c.horsepower));
    const maxSpeed = Math.max(...cars.map((c) => c.topSpeed));
    const minAccel = Math.min(...cars.map((c) => c.acceleration));

    const warningHtml = cars.length < 2
      ? `<div style="margin-bottom:14px;padding:12px 16px;border-radius:12px;background:var(--accent-soft);border:1px solid var(--border-gold);font-size:0.88rem;">${t('compare_need_two', { n: 2 - cars.length })}</div>`
      : '';

    container.innerHTML = `
      ${warningHtml}
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>${t('nav_compare')}</th>
              ${cars.map((c) => `
                <th>
                  <div class="compare-car-head">
                    <img src="${c.images[0]}" alt="${escapeHtml(c.model)}" onerror="window.__luxuryImgFallback(this)">
                    <div>
                      <div class="car-brand-tag">${escapeHtml(c.brand)}</div>
                      <div style="font-size:0.96rem;font-weight:700;">${escapeHtml(c.model)}</div>
                    </div>
                    <button type="button" class="btn btn-outline btn-sm" data-action="compare" data-id="${c.id}">${t('remove_label')}</button>
                  </div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><td>${t('spec_price')}</td>${cars.map((c) => `<td class="${c.price === minPrice && cars.length > 1 ? 'compare-best' : ''}" style="font-family:'JetBrains Mono',monospace;">${formatUSD(c.price)}</td>`).join('')}</tr>
            <tr><td>${t('spec_engine')}</td>${cars.map((c) => `<td>${escapeHtml(c.engine)}</td>`).join('')}</tr>
            <tr><td>${t('spec_hp')}</td>${cars.map((c) => `<td class="${c.horsepower === maxHp && cars.length > 1 ? 'compare-best' : ''}">${c.horsepower} ${t('hp_unit')}</td>`).join('')}</tr>
            <tr><td>${t('spec_speed')}</td>${cars.map((c) => `<td class="${c.topSpeed === maxSpeed && cars.length > 1 ? 'compare-best' : ''}">${c.topSpeed} ${t('kmh_unit')}</td>`).join('')}</tr>
            <tr><td>${t('spec_accel')}</td>${cars.map((c) => `<td class="${c.acceleration === minAccel && cars.length > 1 ? 'compare-best' : ''}">${c.acceleration} ${t('sec_unit')}</td>`).join('')}</tr>
            <tr><td>${t('spec_fuel')}</td>${cars.map((c) => `<td>${escapeHtml(VALUE_TRANSLATIONS.fuel[state.lang][c.fuelType] || c.fuelType)}</td>`).join('')}</tr>
            <tr><td>${t('spec_trans')}</td>${cars.map((c) => `<td>${escapeHtml(c.transmission)}</td>`).join('')}</tr>
            <tr><td>${t('spec_year')}</td>${cars.map((c) => `<td>${c.year}</td>`).join('')}</tr>
            <tr><td>${t('spec_mileage')}</td>${cars.map((c) => `<td>${c.mileage.toLocaleString()} ${t('km_unit')}</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
    `;
  }

  // ========================================================================
  // CAR DETAILS MODAL (WITH GALLERY CAROUSEL & SWIPE)
  // ========================================================================
  function openCarDetails(carId, openModal = true) {
    const car = CARS_CATALOG.find((c) => c.id === carId);
    if (!car) return;

    if (openModal) {
      state.detailsCarId = carId;
      state.detailsImgIndex = 0;
      trackRecentlyViewed(carId);
    }

    const modal = $('#carDetailsModal');
    const content = $('#carDetailsContent');
    if (!modal || !content) return;

    const inFav = state.favorites.includes(car.id);
    const inComp = state.compare.includes(car.id);
    const fuelLabel = VALUE_TRANSLATIONS.fuel[state.lang][car.fuelType] || car.fuelType;
    const colorLabel = VALUE_TRANSLATIONS.color[state.lang][car.color] || car.color;

    content.innerHTML = `
      <div class="details-layout">
        <div>
          <div class="details-gallery-main" id="detailsGalleryMain">
            <img id="detailsMainImg" src="${car.images[state.detailsImgIndex]}" alt="${escapeHtml(car.model)}" onerror="window.__luxuryImgFallback(this)">
            <button type="button" class="details-gallery-nav prev" id="detailsImgPrev" aria-label="Previous image">
              <i data-lucide="chevron-left" width="18" height="18"></i>
            </button>
            <button type="button" class="details-gallery-nav next" id="detailsImgNext" aria-label="Next image">
              <i data-lucide="chevron-right" width="18" height="18"></i>
            </button>
          </div>
          <div class="details-thumbs">
            ${car.images.map((img, i) => `
              <button type="button" class="details-thumb-btn ${i === state.detailsImgIndex ? 'active' : ''}" data-thumb-idx="${i}">
                <img src="${img}" alt="${escapeHtml(car.model)} ${i + 1}" onerror="window.__luxuryImgFallback(this)">
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;">
          <div class="car-brand-tag">${escapeHtml(car.brand)} • ${car.year}</div>
          <h2 id="detailsTitle" style="font-family:'Cinzel',Georgia,serif;font-size:1.65rem;line-height:1.2;margin-bottom:10px;">${escapeHtml(car.model)}</h2>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
            <strong style="font-family:'JetBrains Mono',monospace;font-size:1.55rem;color:var(--accent);">${formatUSD(car.price)}</strong>
            ${car.discount > 0 ? `<span class="price-original">${formatUSD(car.originalPrice)}</span><span class="badge-pill badge-discount">-${car.discount}%</span>` : ''}
          </div>
          <p style="font-size:0.9rem;color:var(--text-muted-light);line-height:1.65;">${escapeHtml(getCarDescription(car, state.lang))}</p>

          <div class="details-specs-grid">
            <div class="details-spec-item"><span>${t('spec_engine')}</span><strong>${escapeHtml(car.engine)}</strong></div>
            <div class="details-spec-item"><span>${t('spec_hp')}</span><strong>${car.horsepower} ${t('hp_unit')}</strong></div>
            <div class="details-spec-item"><span>${t('spec_speed')}</span><strong>${car.topSpeed} ${t('kmh_unit')}</strong></div>
            <div class="details-spec-item"><span>${t('spec_accel')}</span><strong>${car.acceleration} ${t('sec_unit')}</strong></div>
            <div class="details-spec-item"><span>${t('spec_fuel')}</span><strong>${escapeHtml(fuelLabel)}</strong></div>
            <div class="details-spec-item"><span>${t('spec_trans')}</span><strong>${escapeHtml(car.transmission)}</strong></div>
            <div class="details-spec-item"><span>${t('spec_mileage')}</span><strong>${car.mileage.toLocaleString()} ${t('km_unit')}</strong></div>
            <div class="details-spec-item"><span>${t('spec_color')}</span><strong>${escapeHtml(colorLabel)}</strong></div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:10px;">
            <button type="button" class="btn btn-gold" id="detailsOrderNowBtn">${t('btn_order_now')}</button>
            <button type="button" class="btn btn-outline" data-action="cart" data-id="${car.id}">${t('btn_add_cart')}</button>
            <button type="button" class="icon-action-btn ${inFav ? 'active' : ''}" data-action="fav" data-id="${car.id}" aria-label="Favorite"><i data-lucide="heart" width="17" height="17"></i></button>
            <button type="button" class="icon-action-btn ${inComp ? 'active' : ''}" data-action="compare" data-id="${car.id}" aria-label="Compare"><i data-lucide="git-compare" width="17" height="17"></i></button>
          </div>
        </div>
      </div>
    `;

    const setDetailImg = (idx) => {
      state.detailsImgIndex = (idx + car.images.length) % car.images.length;
      const imgEl = $('#detailsMainImg');
      if (imgEl) imgEl.src = car.images[state.detailsImgIndex];
      content.querySelectorAll('.details-thumb-btn').forEach((b, i) => b.classList.toggle('active', i === state.detailsImgIndex));
    };

    $('#detailsImgPrev')?.addEventListener('click', () => setDetailImg(state.detailsImgIndex - 1));
    $('#detailsImgNext')?.addEventListener('click', () => setDetailImg(state.detailsImgIndex + 1));
    content.querySelectorAll('[data-thumb-idx]').forEach((b) => {
      b.addEventListener('click', () => setDetailImg(Number(b.dataset.thumbIdx)));
    });
    attachSwipe($('#detailsGalleryMain'), () => setDetailImg(state.detailsImgIndex + 1), () => setDetailImg(state.detailsImgIndex - 1));

    $('#detailsOrderNowBtn')?.addEventListener('click', () => {
      closeModal('#carDetailsModal');
      openOrderModal(car.id);
    });

    if (openModal) modal.classList.add('is-open');
    refreshIcons();
  }

  // ========================================================================
  // DRAWERS & ORDER / PROFILE MODALS
  // ========================================================================
  function renderFavoritesDrawer() {
    const body = $('#favoritesBody');
    if (!body) return;
    const cars = state.favorites.map((id) => CARS_CATALOG.find((c) => c.id === id)).filter(Boolean);
    if (cars.length === 0) {
      body.innerHTML = `<p style="color:var(--text-muted-light);text-align:center;margin-top:40px;">${t('fav_empty')}</p>`;
      return;
    }
    body.innerHTML = cars.map((car) => `
      <div class="drawer-car-item">
        <img src="${car.images[0]}" alt="${escapeHtml(car.model)}" onerror="window.__luxuryImgFallback(this)">
        <div style="min-width:0;">
          <div style="font-size:0.72rem;color:var(--accent);font-weight:700;">${escapeHtml(car.brand)}</div>
          <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(car.model)}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;">${formatUSD(car.price)}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="icon-action-btn" data-action="cart" data-id="${car.id}" aria-label="Cart"><i data-lucide="shopping-bag" width="15" height="15"></i></button>
          <button type="button" class="icon-action-btn" data-action="fav" data-id="${car.id}" aria-label="Remove"><i data-lucide="trash-2" width="15" height="15"></i></button>
        </div>
      </div>
    `).join('');
  }

  function renderCartDrawer() {
    const body = $('#cartBody');
    const totalEl = $('#cartTotalAmount');
    if (!body || !totalEl) return;

    let total = 0;
    const rows = state.cart.map((item) => {
      const car = CARS_CATALOG.find((c) => c.id === item.id);
      if (!car) return '';
      const qty = item.qty || 1;
      total += car.price * qty;
      return `
        <div class="drawer-car-item">
          <img src="${car.images[0]}" alt="${escapeHtml(car.model)}" onerror="window.__luxuryImgFallback(this)">
          <div style="min-width:0;">
            <div style="font-size:0.72rem;color:var(--accent);font-weight:700;">${escapeHtml(car.brand)}</div>
            <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(car.model)}</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.85rem;">${formatUSD(car.price)} × ${qty}</div>
          </div>
          <button type="button" class="icon-action-btn" data-remove-cart="${car.id}" aria-label="Remove"><i data-lucide="trash-2" width="15" height="15"></i></button>
        </div>`;
    }).join('');

    body.innerHTML = rows || `<p style="color:var(--text-muted-light);text-align:center;margin-top:40px;">${t('cart_empty')}</p>`;
    totalEl.textContent = formatUSD(total);

    body.querySelectorAll('[data-remove-cart]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.removeCart)));
    });
  }

  function openOrderModal(singleCarId = null) {
    state.orderSingleCarId = singleCarId;
    let summary = '';
    if (singleCarId) {
      const c = CARS_CATALOG.find((x) => x.id === singleCarId);
      if (c) summary = `${c.brand} ${c.model} (${formatUSD(c.price)})`;
    } else if (state.cart.length > 0) {
      summary = state.cart
        .map((item) => {
          const c = CARS_CATALOG.find((x) => x.id === item.id);
          return c ? `${c.brand} ${c.model} ×${item.qty || 1}` : '';
        })
        .filter(Boolean)
        .join(', ');
    }
    if (!summary) {
      showToast(t('cart_empty'), 'error');
      return;
    }
    $('#orderCarSelect').value = summary;
    $('#errOrderName').textContent = '';
    $('#errOrderPhone').textContent = '';
    $('#errOrderEmail').textContent = '';
    $('#orderModal').classList.add('is-open');
  }

  function openProfileModal() {
    const content = $('#profileContent');
    if (!content) return;
    const ordersHtml = state.orders.length === 0
      ? `<p style="color:var(--text-muted-light);font-size:0.9rem;">${t('profile_no_orders')}</p>`
      : state.orders.map((o) => `
          <div class="details-spec-item" style="margin-bottom:10px;">
            <span>${escapeHtml(o.date)} • ${escapeHtml(o.name)}</span>
            <strong style="display:block;margin-top:4px;">${escapeHtml(o.cars)}</strong>
          </div>
        `).join('');

    content.innerHTML = `
      <h2 id="profileModalTitle" style="font-family:'Cinzel',Georgia,serif;margin-bottom:14px;">${t('profile_title')}</h2>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px;">
        <div class="details-spec-item"><span>${t('fav_title')}</span><strong>${state.favorites.length}</strong></div>
        <div class="details-spec-item"><span>${t('cart_title')}</span><strong>${state.cart.length}</strong></div>
        <div class="details-spec-item"><span>${t('nav_compare')}</span><strong>${state.compare.length}/4</strong></div>
      </div>
      <h4 style="margin-bottom:10px;">${t('profile_orders')}</h4>
      <div style="max-height:240px;overflow-y:auto;">${ordersHtml}</div>
    `;
    $('#profileModal').classList.add('is-open');
  }

  function closeModal(selector) {
    const el = $(selector);
    if (el) el.classList.remove('is-open');
    if (selector === '#carDetailsModal') state.detailsCarId = null;
  }

  // Touch Swipe Helper
  function attachSwipe(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    el.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  // ========================================================================
  // EVENT BINDINGS & INITIALIZATION
  // ========================================================================
  function bindEvents() {
    // Sticky Header & Scroll To Top
    const header = $('#siteHeader');
    const scrollBtn = $('#scrollTopBtn');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      scrollBtn?.classList.toggle('visible', y > 420);
    }, { passive: true });

    scrollBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Theme & Language
    $('#themeToggleBtn')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Mobile Menu
    const mobileDrawer = $('#mobileDrawer');
    const toggleMobile = (open) => {
      mobileDrawer?.classList.toggle('is-open', open);
      mobileDrawer?.setAttribute('aria-hidden', String(!open));
    };
    $('#mobileMenuOpenBtn')?.addEventListener('click', () => toggleMobile(true));
    $('#mobileMenuCloseBtn')?.addEventListener('click', () => toggleMobile(false));
    $('#mobileDrawerBackdrop')?.addEventListener('click', () => toggleMobile(false));
    $$('.mobile-nav-link').forEach((a) => a.addEventListener('click', () => toggleMobile(false)));

    // Hero & Carousels
    $('#heroPrevBtn')?.addEventListener('click', () => setHeroSlide(state.heroIndex - 1));
    $('#heroNextBtn')?.addEventListener('click', () => setHeroSlide(state.heroIndex + 1));
    attachSwipe($('#hero'), () => setHeroSlide(state.heroIndex + 1), () => setHeroSlide(state.heroIndex - 1));

    $('#limitedPrevBtn')?.addEventListener('click', () => {
      state.limitedIndex = (state.limitedIndex - 1 + LIMITED_CARS.length) % LIMITED_CARS.length;
      renderLimitedSection();
      refreshIcons();
    });
    $('#limitedNextBtn')?.addEventListener('click', () => {
      state.limitedIndex = (state.limitedIndex + 1) % LIMITED_CARS.length;
      renderLimitedSection();
      refreshIcons();
    });
    attachSwipe($('#limitedShowcase'), () => $('#limitedNextBtn').click(), () => $('#limitedPrevBtn').click());

    $('#premiumPrevBtn')?.addEventListener('click', () => {
      const maxIdx = Math.max(0, PREMIUM_CAROUSEL_CARS.length - getPremiumPerView());
      state.premiumIndex = state.premiumIndex <= 0 ? maxIdx : state.premiumIndex - 1;
      updatePremiumCarouselPosition();
      resetPremiumAutoplay();
    });
    $('#premiumNextBtn')?.addEventListener('click', () => {
      const maxIdx = Math.max(0, PREMIUM_CAROUSEL_CARS.length - getPremiumPerView());
      state.premiumIndex = state.premiumIndex >= maxIdx ? 0 : state.premiumIndex + 1;
      updatePremiumCarouselPosition();
      resetPremiumAutoplay();
    });
    attachSwipe($('#premiumCarouselViewport'), () => $('#premiumNextBtn').click(), () => $('#premiumPrevBtn').click());
    window.addEventListener('resize', updatePremiumCarouselPosition);

    // Search & Filters
    const searchInput = $('#searchInput');
    const clearSearch = $('#searchClearBtn');
    searchInput?.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      state.currentPage = 1;
      clearSearch?.classList.toggle('visible', state.filters.search.length > 0);
      renderCatalog();
    });
    clearSearch?.addEventListener('click', () => {
      searchInput.value = '';
      state.filters.search = '';
      clearSearch.classList.remove('visible');
      state.currentPage = 1;
      renderCatalog();
    });

    const filterMap = [
      ['#brandFilter', 'brand'],
      ['#yearFilter', 'year'],
      ['#fuelFilter', 'fuel'],
      ['#transmissionFilter', 'transmission'],
      ['#colorFilter', 'color'],
      ['#categoryFilter', 'category'],
      ['#sortSelect', 'sort']
    ];
    for (const [sel, prop] of filterMap) {
      $(sel)?.addEventListener('change', (e) => {
        state.filters[prop] = e.target.value;
        state.currentPage = 1;
        if (prop === 'brand') renderBrandsSection();
        renderCatalog();
      });
    }

    $('#priceRangeSlider')?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      state.filters.maxPrice = val;
      $('#maxPriceLabel').textContent = formatUSD(val);
      state.currentPage = 1;
      renderCatalog();
    });

    $$('.quick-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('.quick-tab').forEach((x) => x.classList.remove('active'));
        tab.classList.add('active');
        state.filters.collection = tab.dataset.collection;
        state.currentPage = 1;
        renderCatalog();
      });
    });

    $('#resetFiltersBtn')?.addEventListener('click', resetAllFilters);
    $('#resetBrandBtn')?.addEventListener('click', () => {
      resetAllFilters();
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    });

    $('#filterDiscountsBtn')?.addEventListener('click', () => {
      resetAllFilters();
      state.filters.collection = 'discount';
      $$('.quick-tab').forEach((x) => x.classList.toggle('active', x.dataset.collection === 'discount'));
      renderCatalog();
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Footer Brand Links
    $$('[data-footer-brand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resetAllFilters();
        state.filters.brand = btn.dataset.footerBrand;
        $('#brandFilter').value = state.filters.brand;
        renderBrandsSection();
        renderCatalog();
        $('#catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Delegated Card Actions (Details, Favorite, Compare, Add to Cart)
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-action]');
      if (!trigger) return;
      const action = trigger.dataset.action;
      const id = Number(trigger.dataset.id);
      if (!id) return;

      if (action === 'details') openCarDetails(id, true);
      else if (action === 'fav') toggleFavorite(id);
      else if (action === 'compare') toggleCompare(id);
      else if (action === 'cart') addToCart(id);
    });

    // Clear History & Compare
    $('#clearRecentBtn')?.addEventListener('click', () => {
      state.recent = [];
      safeStorageSet(STORAGE_KEYS.RECENT, []);
      renderRecentlyViewed();
    });

    const clearCompare = () => {
      state.compare = [];
      safeStorageSet(STORAGE_KEYS.COMPARE, []);
      syncAllViews();
    };
    $('#clearCompareBtn')?.addEventListener('click', clearCompare);
    $('#compareBarClearBtn')?.addEventListener('click', clearCompare);

    // Drawers & Modals
    $('#favoritesOpenBtn')?.addEventListener('click', () => $('#favoritesDrawer').classList.add('is-open'));
    $('#closeFavoritesBtn')?.addEventListener('click', () => $('#favoritesDrawer').classList.remove('is-open'));
    $('#favoritesDrawer')?.addEventListener('click', (e) => {
      if (e.target.id === 'favoritesDrawer') $('#favoritesDrawer').classList.remove('is-open');
    });
    $('#clearFavoritesBtn')?.addEventListener('click', () => {
      state.favorites = [];
      safeStorageSet(STORAGE_KEYS.FAVORITES, []);
      syncAllViews();
    });

    $('#cartOpenBtn')?.addEventListener('click', () => $('#cartDrawer').classList.add('is-open'));
    $('#closeCartBtn')?.addEventListener('click', () => $('#cartDrawer').classList.remove('is-open'));
    $('#cartDrawer')?.addEventListener('click', (e) => {
      if (e.target.id === 'cartDrawer') $('#cartDrawer').classList.remove('is-open');
    });
    $('#openOrderFormBtn')?.addEventListener('click', () => {
      $('#cartDrawer').classList.remove('is-open');
      openOrderModal(null);
    });

    $('#profileOpenBtn')?.addEventListener('click', openProfileModal);
    $('#closeDetailsModalBtn')?.addEventListener('click', () => closeModal('#carDetailsModal'));
    $('#closeOrderModalBtn')?.addEventListener('click', () => closeModal('#orderModal'));
    $('#closeProfileModalBtn')?.addEventListener('click', () => closeModal('#profileModal'));

    ['#carDetailsModal', '#orderModal', '#profileModal'].forEach((sel) => {
      $(sel)?.addEventListener('click', (e) => {
        if ('#' + e.target.id === sel) closeModal(sel);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('#carDetailsModal');
        closeModal('#orderModal');
        closeModal('#profileModal');
        $('#favoritesDrawer')?.classList.remove('is-open');
        $('#cartDrawer')?.classList.remove('is-open');
        toggleMobile(false);
      }
    });

    // Order Form Validation & Demo Submission
    $('#orderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#orderName').value.trim();
      const phone = $('#orderPhone').value.trim();
      const email = $('#orderEmail').value.trim();
      const cars = $('#orderCarSelect').value.trim();

      let valid = true;
      $('#errOrderName').textContent = name.length < 2 ? t('toast_err_form') : '';
      if (name.length < 2) valid = false;

      $('#errOrderPhone').textContent = phone.length < 7 ? t('toast_err_form') : '';
      if (phone.length < 7) valid = false;

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      $('#errOrderEmail').textContent = !emailOk ? t('toast_err_form') : '';
      if (!emailOk) valid = false;

      if (!valid) {
        showToast(t('toast_err_form'), 'error');
        return;
      }

      state.orders.unshift({
        date: new Date().toLocaleString(),
        name,
        phone,
        email,
        cars
      });
      safeStorageSet(STORAGE_KEYS.ORDERS, state.orders.slice(0, 20));

      if (!state.orderSingleCarId) {
        state.cart = [];
        safeStorageSet(STORAGE_KEYS.CART, []);
      }

      $('#orderForm').reset();
      closeModal('#orderModal');
      showToast(t('toast_order_ok'), 'success');
      syncAllViews();
    });

    // Contact & Newsletter Forms
    $('#contactForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#contactName').value.trim();
      const phone = $('#contactPhone').value.trim();
      const msg = $('#contactMessage').value.trim();
      if (name.length < 2 || phone.length < 7 || msg.length < 3) {
        showToast(t('toast_err_form'), 'error');
        return;
      }
      $('#contactForm').reset();
      showToast(t('toast_contact_ok'), 'success');
    });

    $('#newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#newsletterEmail').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast(t('toast_err_form'), 'error');
        return;
      }
      $('#newsletterForm').reset();
      showToast(t('toast_news_ok'), 'success');
    });
  }

  function init() {
    applyTheme(state.theme);
    renderHeroCarousel();
    resetHeroAutoplay();
    applyLanguage(state.lang);
    updateHeaderBadges();
    bindEvents();
    resetPremiumAutoplay();
    refreshIcons();

    const loader = $('#pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('is-hidden'), 320);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
