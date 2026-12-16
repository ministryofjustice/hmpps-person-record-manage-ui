import {
  RECORD_COMPOSITION_NAME_TABLE_HEADING,
  RECORD_COMPOSITION_SOURCE_SYSTEM_ID_TABLE_HEADING,
  RECORD_COMPOSITION_SOURCE_SYSTEM_TABLE_HEADING,
  RECORD_COMPOSITION_ACTIONS_HEADING,
} from '../domain/constants/clusterPage'
import type { Record } from '../data/model/clusterDetailResponse'
import { Heading, LinkItem, Row, Table, TextItem } from './types/table'
import { RECORD_COMPOSITION_TABLE_ID } from '../domain/ids/clusterPageIds'

const buildReadableName = (record: Record) => {
  return [record.firstName, record.middleName, record.lastName].filter(name => name != null || name === '').join(' ')
}

const buildRecordCompositionTable = (records: Record[]): Table => {
  const rows = records.map(record => {
    return Row(
      TextItem(record.sourceSystemId),
      TextItem(buildReadableName(record)),
      TextItem(record.sourceSystem),
      LinkItem('Score', `/score/${record.matchId}`),
    )
  })

  return Table({
    head: [
      Heading(RECORD_COMPOSITION_SOURCE_SYSTEM_ID_TABLE_HEADING),
      Heading(RECORD_COMPOSITION_NAME_TABLE_HEADING),
      Heading(RECORD_COMPOSITION_SOURCE_SYSTEM_TABLE_HEADING),
      Heading(RECORD_COMPOSITION_ACTIONS_HEADING),
    ],
    rows,
    attributes: {
      id: RECORD_COMPOSITION_TABLE_ID,
    },
  })
}

export default buildRecordCompositionTable
