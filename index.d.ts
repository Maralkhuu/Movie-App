type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
   adult: boolean,
    backdrop_path: string,
    genre_ids: number[],
    id: number,
    title: string,
    overview: string,
    poster_path: string,
    vote_average: number,
}