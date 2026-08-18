export interface Social {
  _id?: string;
  platform: string;
  label: string;
  url: string;
  icon: string;
  enabled: boolean;
  order?: number;
}
