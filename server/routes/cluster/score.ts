import { Router, Request } from 'express'

import { Page, Services } from '../../services'
import buildScoreTable from '../../builders/scoreTable.builder'

export default function routes({ auditService, personRecordService }: Services): Router {
  const router = Router()

  router.get('/score/:matchId', async (req: Request, res, _) => {
    const { username } = res.locals.user
    const matchId = req.params.matchId as string

    const scores = await personRecordService.getScore(username, matchId)
    const scoreTable = buildScoreTable(scores)
    await auditService.logPageView(Page.SCORE, { who: res.locals.user.username, correlationId: req.id })
    return res.render('pages/score', {
      matchId,
      scoreTable,
    })
  })
  return router
}
