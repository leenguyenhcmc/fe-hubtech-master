export interface BlogInterface {
  id: string;
  thumbnail?: string;
  date?: string;
  year?: string;
  title?: string;
  description?: string;
  typeColor?: string;
  typeText?: string;
  content?: string;
}

export interface RequirementInterface {
  id: string;
  label?: string;
  requires?: string[];
}

export interface JobInterface {
  id: string;
  title?: string;
  description?: string;
  location?: string;
  time?: string;
  isNew?: boolean;
  content?: RequirementInterface[];
}

export interface MediaInterface {
  id: string;
  type: string;
  thumbnail?: string;
  title?: string;
  urlVideo?: string;
  images?: string[];
  time?: string;
}

export interface VideoInterface {
  id: string;
  thumbnail?: string;
  title?: string;
  url?: string;
}

export interface ToolContactInterface {
  zalo?: string;
  mail?: string;
  phone?: string;
  facebook?: string;
}
