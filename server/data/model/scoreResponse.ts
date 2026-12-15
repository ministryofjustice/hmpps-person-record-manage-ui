export interface ScoreResponse {
  candidateMatchId: string
  candidateMatchProbability: number
  candidateMatchWeight: number
  candidateShouldJoin: boolean
  candidateShouldFracture: boolean
}
