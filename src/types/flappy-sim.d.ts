// Types for public/games/flappy-sim.js, the Flappy Billu game rules shared by the game page and /api/flappy.
declare module '*flappy-sim.js' {
  const FlappySim: {
    C: { TPS: number; MAX_TICKS: number };
    replay(seed: number, flaps: number[], maxTicks?: number): { score: number; ticks: number; dead: boolean };
  };
  export default FlappySim;
}
