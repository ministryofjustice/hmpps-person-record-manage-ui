import type { Express } from 'express'
import request from 'supertest'
import { AuditService } from '@ministryofjustice/hmpps-audit-client'
import { appWithAllRoutes, user } from '../testutils/appSetup'
import PersonRecordService from '../../services/personRecordService'
import { PersonRecordApiClient } from '../../data'
import { Page } from '../../services'

jest.mock('@ministryofjustice/hmpps-audit-client')
jest.mock('../../data/personRecordApiClient')
jest.mock('../../services/personRecordService')

const auditService = new AuditService({} as never) as jest.Mocked<AuditService>
const personRecordService = new PersonRecordService({} as PersonRecordApiClient) as jest.Mocked<PersonRecordService>

let app: Express

beforeEach(() => {
  app = appWithAllRoutes({
    services: {
      auditService,
      personRecordService,
    },
    userSupplier: () => user,
  })
  auditService.logPageView.mockResolvedValue()
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('GET /score/:matchId', () => {
  it('should render the score table', () => {
    personRecordService.getScore.mockResolvedValue([
      {
        candidate_match_id: 'candidate-1',
        candidate_match_probability: 0.99,
        candidate_match_weight: 22,
        candidate_should_join: true,
        candidate_should_fracture: false,
      },
    ])

    return request(app)
      .get('/score/matchId1')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('id="score-table"')
        expect(res.text).toContain('candidate-1')
        expect(res.text).not.toContain('No scores found for this match ID')
        expect(auditService.logPageView).toHaveBeenCalledWith(Page.SCORE, {
          who: user.username,
          correlationId: expect.any(String),
        })
      })
  })

  it('should render a message and no table when there are no scores', () => {
    personRecordService.getScore.mockResolvedValue([])

    return request(app)
      .get('/score/matchId1')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('No scores found for this match ID')
        expect(res.text).not.toContain('id="score-table"')
      })
  })
})
