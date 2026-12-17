// Column and sort keys that show TMDb, IMDb, Rotten Tomatoes or Trakt ratings.
const ratingKeys = [
  'tmdbRating',
  'imdbRating',
  'rottenTomatoesRating',
  'traktRating',
];

function isRatingKey(key: string) {
  return ratingKeys.includes(key);
}

export default isRatingKey;
