// The public layer definitions (/0) publish the classes and RGB values.
const directory =
  'https://controlmap.mgb.gov.ph/arcgis/rest/services/GeospatialDataInventory_Public';

export const hazards = {
  flood: {
    label: 'Flood',
    source: directory + '/GDI_Detailed_Flood_Susceptibility_Public/MapServer',
    legend: {
      'Very high': '#002673',
      High: '#5900ff',
      Moderate: '#b045ff',
      Low: '#e3d1ff',
    },
  },
  landslide: {
    label: 'Rain-induced landslide',
    source:
      directory +
      '/GDI_Detailed_Rain_induced_Landslide_Susceptibility_Public/MapServer',
    legend: {
      'Very high': '#902400',
      High: '#ff0000',
      Moderate: '#008000',
      Low: '#ffff00',
      'Debris flow path or possible accumulation zone': '#000000',
    },
  },
};

export type Hazard = 'off' | keyof typeof hazards;

/** Unrecognized values must leave both optional hazard layers off. */
export function hazardFromParams(params: URLSearchParams): Hazard {
  const layer = params.get('hazard');
  return layer === 'flood' || layer === 'landslide' ? layer : 'off';
}
