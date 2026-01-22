// Philippine Regions, Provinces, and Cities Data
export interface Region {
  id: string
  name: string
  provinces: Province[]
}

export interface Province {
  id: string
  name: string
  cities: City[]
}

export interface City {
  id: string
  name: string
  barangays?: string[]
}

export const philippineRegions: Region[] = [
  {
    id: "ncr",
    name: "National Capital Region (NCR)",
    provinces: [
      {
        id: "metro-manila",
        name: "Metro Manila",
        cities: [
          { id: "manila", name: "Manila", barangays: [] },
          { id: "quezon-city", name: "Quezon City", barangays: [] },
          { id: "makati", name: "Makati", barangays: [] },
          { id: "pasig", name: "Pasig", barangays: [] },
          { id: "taguig", name: "Taguig", barangays: [] },
          { id: "mandaluyong", name: "Mandaluyong", barangays: [] },
          { id: "san-juan", name: "San Juan", barangays: [] },
          { id: "pasay", name: "Pasay", barangays: [] },
          { id: "paranaque", name: "Parañaque", barangays: [] },
          { id: "las-pinas", name: "Las Piñas", barangays: [] },
          { id: "muntinlupa", name: "Muntinlupa", barangays: [] },
          { id: "marikina", name: "Marikina", barangays: [] },
          { id: "valenzuela", name: "Valenzuela", barangays: [] },
          { id: "caloocan", name: "Caloocan", barangays: [] },
          { id: "malabon", name: "Malabon", barangays: [] },
          { id: "navotas", name: "Navotas", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "car",
    name: "Cordillera Administrative Region (CAR)",
    provinces: [
      {
        id: "benguet",
        name: "Benguet",
        cities: [
          { id: "baguio", name: "Baguio", barangays: [] },
          { id: "la-trinidad", name: "La Trinidad", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-1",
    name: "Ilocos Region (Region I)",
    provinces: [
      {
        id: "ilocos-norte",
        name: "Ilocos Norte",
        cities: [
          { id: "laoag", name: "Laoag", barangays: [] },
        ],
      },
      {
        id: "ilocos-sur",
        name: "Ilocos Sur",
        cities: [
          { id: "vigan", name: "Vigan", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-2",
    name: "Cagayan Valley (Region II)",
    provinces: [
      {
        id: "cagayan",
        name: "Cagayan",
        cities: [
          { id: "tuguegarao", name: "Tuguegarao", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-3",
    name: "Central Luzon (Region III)",
    provinces: [
      {
        id: "pampanga",
        name: "Pampanga",
        cities: [
          { id: "angeles", name: "Angeles", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-4a",
    name: "CALABARZON (Region IV-A)",
    provinces: [
      {
        id: "laguna",
        name: "Laguna",
        cities: [
          { id: "calamba", name: "Calamba", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-4b",
    name: "MIMAROPA (Region IV-B)",
    provinces: [
      {
        id: "palawan",
        name: "Palawan",
        cities: [
          { id: "puerto-princesa", name: "Puerto Princesa", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-5",
    name: "Bicol Region (Region V)",
    provinces: [
      {
        id: "albay",
        name: "Albay",
        cities: [
          { id: "legazpi", name: "Legazpi", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-6",
    name: "Western Visayas (Region VI)",
    provinces: [
      {
        id: "iloilo",
        name: "Iloilo",
        cities: [
          { id: "iloilo-city", name: "Iloilo City", barangays: [] },
        ],
      },
      {
        id: "negros-occidental",
        name: "Negros Occidental",
        cities: [
          { id: "bacolod", name: "Bacolod", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-7",
    name: "Central Visayas (Region VII)",
    provinces: [
      {
        id: "cebu",
        name: "Cebu",
        cities: [
          { id: "cebu-city", name: "Cebu City", barangays: [] },
          { id: "lapu-lapu", name: "Lapu-Lapu", barangays: [] },
          { id: "mandaue", name: "Mandaue", barangays: [] },
        ],
      },
      {
        id: "bohol",
        name: "Bohol",
        cities: [
          { id: "tagbilaran", name: "Tagbilaran", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-8",
    name: "Eastern Visayas (Region VIII)",
    provinces: [
      {
        id: "leyte",
        name: "Leyte",
        cities: [
          { id: "tacloban", name: "Tacloban", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-9",
    name: "Zamboanga Peninsula (Region IX)",
    provinces: [
      {
        id: "zamboanga-del-sur",
        name: "Zamboanga del Sur",
        cities: [
          { id: "zamboanga-city", name: "Zamboanga City", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-10",
    name: "Northern Mindanao (Region X)",
    provinces: [
      {
        id: "misamis-oriental",
        name: "Misamis Oriental",
        cities: [
          { id: "cagayan-de-oro", name: "Cagayan de Oro", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-11",
    name: "Davao Region (Region XI)",
    provinces: [
      {
        id: "davao-del-sur",
        name: "Davao del Sur",
        cities: [
          { id: "davao-city", name: "Davao City", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-12",
    name: "SOCCSKSARGEN (Region XII)",
    provinces: [
      {
        id: "south-cotabato",
        name: "South Cotabato",
        cities: [
          { id: "general-santos", name: "General Santos", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "region-13",
    name: "Caraga (Region XIII)",
    provinces: [
      {
        id: "agusan-del-norte",
        name: "Agusan del Norte",
        cities: [
          { id: "butuan", name: "Butuan", barangays: [] },
        ],
      },
    ],
  },
  {
    id: "barmm",
    name: "Bangsamoro Autonomous Region in Muslim Mindanao (BARMM)",
    provinces: [
      {
        id: "maguindanao",
        name: "Maguindanao",
        cities: [
          { id: "cotabato-city", name: "Cotabato City", barangays: [] },
        ],
      },
    ],
  },
]

export function getRegionById(id: string): Region | undefined {
  return philippineRegions.find((r) => r.id === id)
}

export function getProvinceById(regionId: string, provinceId: string): Province | undefined {
  const region = getRegionById(regionId)
  return region?.provinces.find((p) => p.id === provinceId)
}

export function getCityById(regionId: string, provinceId: string, cityId: string): City | undefined {
  const province = getProvinceById(regionId, provinceId)
  return province?.cities.find((c) => c.id === cityId)
}
