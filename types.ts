export interface Recipe {
  id: number;
  imageUrl: string | null;
  titolo: string;
  descrizioneBreve: string;
  descrizioneCompleta: string;
}

export interface AppState {
  headerTitle: string;
  headerImagePosition: string;
  headerImageScale: number;
  introTitle: string;
  introText: string;
  recipes: Recipe[];
  antiWasteIngredients: string;
  antiWasteResult: string | null;
}