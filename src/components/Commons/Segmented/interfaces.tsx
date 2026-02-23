export interface SegmentedContentInterface {
  title: string;
  description: string;
  image: string;
  video?: string;
  actions?: React.ReactNode;
  statistic?: any[];
}

export interface SegmentedInterface {
  id: string;
  label: string;
  content?: SegmentedContentInterface;
}
