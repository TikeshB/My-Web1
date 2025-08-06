export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  location: string;
}

export interface AnimationState {
  currentIndex: number;
  isExpanded: boolean;
  expandedCard: string | null;
}