type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  [x: string]: any;
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  title: string;
  overview: string;
  poster_path: string | null;
  vote_average: number;
  videos?: {
    results: {
      key: string;
      name: string;
    }[];
  };
};

type Videos = {
  results: string[a];
};
