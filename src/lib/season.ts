/**
 * The New Year 2027 theme. It runs by date, India time: midnight sky, fireworks, string lights, the greeting strip and the
 * New Year front page. After the last day the site goes back to its plain look by itself.
 * To end it early, set SEASON_ENDS to a date that has passed.
 */
export const NEW_YEAR = Date.parse('2027-01-01T00:00:00+05:30');
const SEASON_ENDS = Date.parse('2027-02-01T00:00:00+05:30');

export const isNewYearSeason = () => Date.now() < SEASON_ENDS;
