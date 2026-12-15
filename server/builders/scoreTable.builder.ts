import { ScoreResponse } from '../data/model/scoreResponse'
import { Heading, Row, Table, TagColour, TagItem, TextItem } from './types/table'

export const SCORE_TABLE_ID = 'score-table'

const buildBooleanItem = (value: boolean) => (value ? TagItem('Yes', TagColour.GREEN) : TagItem('No', TagColour.RED))

const formatNumber = (value: number | null | undefined, decimals: number): string =>
  value === null || value === undefined ? '' : value.toFixed(decimals)

const buildScoreTable = (scores: ScoreResponse[]): Table => {
  const rows = scores.map(score =>
    Row(
      TextItem(score.candidate_match_id),
      TextItem(formatNumber(score.candidate_match_probability, 7)),
      TextItem(formatNumber(score.candidate_match_weight, 7)),
      buildBooleanItem(score.candidate_should_join),
      buildBooleanItem(score.candidate_should_fracture),
    ),
  )
  return Table({
    head: [
      Heading('Candidate match ID'),
      Heading('Match probability'),
      Heading('Match weight'),
      Heading('Should join'),
      Heading('Should fracture'),
    ],
    rows,
    attributes: { id: SCORE_TABLE_ID },
  })
}

export default buildScoreTable
