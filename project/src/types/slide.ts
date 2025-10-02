export interface SlideData {
  id: number;
  title: string;
  content: {
    heading: string;
    body: string;
    bulletPoints?: string[];
  };
  icon: string;
  bgColor: string;
}