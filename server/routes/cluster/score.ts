import { Router, Request } from 'express'

import { Page, Services } from '../../services'

export default function routes({ auditService, personRecordService }: Services): Router {
  const router = Router()

  router.get('/score/:matchId', async (req: Request, res, _) => {
    const { username } = res.locals.user
    const matchId = req.params.matchId as string

    const scores = await personRecordService.getScore(username, matchId)
    await auditService.logPageView(Page.MATCH_DETAILS, { who: res.locals.user.username, correlationId: req.id })
    return res.render('pages/score', {
      matchId,
      scores,
    })
  })
  return router
}
