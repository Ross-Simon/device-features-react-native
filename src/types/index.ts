export interface TravelEntry {
  id: string;
  imageUri: string;
  address: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

export type RootStackParamList = {
  Home: undefined;
  AddTravelEntry: undefined;
  EntryDetail: { entry: TravelEntry };
};
