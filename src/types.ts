export interface PlaceItem {
  name: string;
  distance: string;
  minutesByFoot?: string;
  description?: string;
}

export interface NearbyCategory {
  id: string;
  index: string;
  title: string;
  places: PlaceItem[];
}

export interface MetricItem {
  value: string;
  unit: string;
  label: string;
  description?: string;
}

export interface Amenity {
  name: string;
  category: 'primary' | 'secondary' | 'accent';
}
