export interface IntervalForProducers {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

export interface IntervalForProducersResponse {
  min: IntervalForProducers[];
  max: IntervalForProducers[];
}
