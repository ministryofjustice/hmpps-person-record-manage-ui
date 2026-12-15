export interface ScoreResponse {
  const candidateMatchId: string
  const candidateMatchProbability: number
  const candidateMatchWeight: number
  const candidateShouldJoin: boolean
  const candidateShouldFracture: boolean
}
