import buildScoreTable from './scoreTable.builder'

describe('buildScoreTable', () => {
  it('builds rows from scores', () => {
    const table = buildScoreTable([
      {
        candidate_match_id: 'abc',
        candidate_match_probability: 0.9999123456,
        candidate_match_weight: 22.345678,
        candidate_should_join: true,
        candidate_should_fracture: false,
      },
    ])

    expect(table.head).toHaveLength(5)
    expect(table.rows).toEqual([
      [
        { text: 'abc' },
        { text: '0.9999123' },
        { text: '22.3456780' },
        { html: '<strong class="govuk-tag govuk-tag--green">Yes</strong>' },
        { html: '<strong class="govuk-tag govuk-tag--red">No</strong>' },
      ],
    ])
  })

  it('handles no scores', () => {
    expect(buildScoreTable([]).rows).toEqual([])
  })
})
