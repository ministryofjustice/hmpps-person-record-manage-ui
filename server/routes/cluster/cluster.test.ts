import type { Express } from 'express'
import request from 'supertest'
import { AuditService } from '@ministryofjustice/hmpps-audit-client'
import { appWithAllRoutes, user } from '../testutils/appSetup'
import { ClusterDetailResponse } from '../../data/model/clusterDetailResponse'
import PersonRecordService from '../../services/personRecordService'
import { EventLogResponse } from '../../data/model/eventLogResponse'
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
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('GET /cluster/uuid1', () => {
  it('should render cluster view page for a specified uuid', () => {
    const cluster: ClusterDetailResponse = {
      uuid: 'uuid1',
      status: 'ACTIVE',
      records: [
        {
          firstName: 'Jane',
          middleName: 'Mary',
          lastName: 'Doe',
          sourceSystemId: '1234',
          sourceSystem: 'DELIUS',
          matchId: '6639fd43-aaaa-450a-87be-557bd3bcf48e',
        },
        {
          firstName: 'John',
          middleName: 'Tom',
          lastName: 'Smith',
          sourceSystemId: '4321',
          sourceSystem: 'NOMIS',
          matchId: '6639fd43-bbbb-450a-87be-557bd3bcf48e',
        },
      ],
      clusterSpec: {},
    }
    const eventLogRes: EventLogResponse = {
      uuid: 'uuid1',
      eventLogs: [
        {
          uuidStatusType: 'ACTIVE',
          firstName: 'John',
          firstNameAliases: ['jon', 'jonny'],
          middleNames: 'c',
          lastName: 'Doe',
          lastNameAliases: ['Doe', 'Dow'],
          dateOfBirth: '1970-Jan-01',
          dateOfBirthAliases: ['1970-Feb-01', '1970-Mar'],
          postcodes: ['SW1', 'SW2'],
          pncs: ['123', '456'],
          cros: ['abc', 'def'],
          sourceSystem: 'DELIUS',
          sourceSystemId: '1234',
          masterDefendantId: '6639fd43-9d01-450a-87be-557bd3bcf48e',
          eventType: 'CPR_UUID_CREATED',
          recordMergedTo: 'abc-123',
          eventTimestamp: '2025-05-12T10:37:56.087296',
          sentenceDates: ['2025-Jan-01', '20205-Mar-01'],
          overrideMarker: '6639fd43-9d01-450a-87be-557bd3bcf47d',
          overrideScopes: ['123', '321'],
        },
      ],
    }

    auditService.logPageView.mockResolvedValue()
    personRecordService.getClusterFromUUID.mockResolvedValue(cluster)
    personRecordService.getEventLog.mockResolvedValue(eventLogRes)

    return request(app)
      .get('/cluster/uuid1')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('Jane Mary Doe')
        expect(res.text).toContain('1234')
        expect(res.text).toContain('DELIUS')
        expect(res.text).toContain('John Tom Smith')
        expect(res.text).toContain('4321')
        expect(res.text).toContain('NOMIS')

        expect(res.text).toContain('Active')
        expect(res.text).toContain('1234')
        expect(res.text).toContain('John')
        expect(res.text).toContain('jon, jonny')
        expect(res.text).toContain('c')
        expect(res.text).toContain('Doe')
        expect(res.text).toContain('Doe, Dow')
        expect(res.text).toContain('1970-Jan-01')
        expect(res.text).toContain('1970-Feb-01, 1970-Mar')
        expect(res.text).toContain('SW1, SW2')
        expect(res.text).toContain('123, 456')
        expect(res.text).toContain('abc, def')
        expect(res.text).toContain('DELIUS')
        expect(res.text).toContain('UUID Created')
        expect(res.text).toContain('abc-123')
        expect(res.text).toContain('2025-05-12\r\n10:37:56.087296')
        expect(res.text).toContain('2025-Jan-01, 20205-Mar-01')
        expect(res.text).toContain('123, 321')

        expect(auditService.logPageView).toHaveBeenCalledWith(Page.CLUSTER_PAGE, {
          who: user.username,
          correlationId: expect.any(String),
        })
      })
  })
})
