// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MockConfigItemType<T=any> = {
  url: string;
  method: string;
  data?: T;
}

export type RequestOptionsType = Partial<{
  mock: {
    enabled: boolean;
    data?: MockConfigItemType[]
  };
}>