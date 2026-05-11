import styled from 'styled-components'

function sgn(n) { return n >= 0 ? `+${n}` : String(n) }

export default function Classement({ elevenths }) {
  if (!elevenths?.length) return null

  // Seul le #1 (pire) est relégué
  const worst = elevenths[0]

  return (
    <>
      {/* Carte "relégué" mise en avant */}
      <RelegCard>
        <RelegTag>⚠ Relégué en championnat régional</RelegTag>
        <RelegName>{worst.name}</RelegName>
        <RelegGroup>{worst.group}</RelegGroup>
        <RelegStats>
          <Rs><RsV>{worst.pts}</RsV><RsL>Pts*</RsL></Rs>
          <Rs><RsV>{worst.j}</RsV><RsL>J*</RsL></Rs>
          <Rs><RsV>{sgn(worst.diff)}</RsV><RsL>Diff*</RsL></Rs>
          <Rs><RsV>{worst.total_pts}</RsV><RsL>Pts gén.</RsL></Rs>
        </RelegStats>
      </RelegCard>

      <TblWrap>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Équipe</th>
              <th>Groupe</th>
              <th>Pts gén.</th>
              <th>J</th>
              <th>G</th>
              <th>N</th>
              <th>P</th>
              <th>Diff gén.</th>
              <ThSep title="Points obtenus uniquement contre les équipes classées 6ᵉ à 10ᵉ de la poule (Art. 6b)">Pts*</ThSep>
              <ThSep>J*</ThSep>
              <th>G*</th>
              <th>N*</th>
              <th>P*</th>
              <th>Diff*</th>
              <th>Bp*</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {elevenths.map((s, i) => (
              <tr key={s.group}>
                <td style={{ color: 'var(--text3)' }}>{i + 1}</td>
                <Tn relegated={i === 0}>{s.name}</Tn>
                <td style={{ color: 'var(--text2)' }}>{s.group}</td>
                <td>{s.total_pts ?? '—'}</td>
                <td style={{ color: 'var(--text2)' }}>{s.total_j ?? '—'}</td>
                <td style={{ color: 'var(--text2)' }}>{s.total_g ?? '—'}</td>
                <td style={{ color: 'var(--text2)' }}>{s.total_n ?? '—'}</td>
                <td style={{ color: 'var(--text2)' }}>{s.total_p ?? '—'}</td>
                <td style={{ color: s.total_diff > 0 ? 'var(--positive)' : s.total_diff < 0 ? 'var(--red)' : 'var(--text2)' }}>{sgn(s.total_diff)}</td>
                <TdSep>{s.pts}</TdSep>
                <TdSep style={{ color: 'var(--text2)' }}>{s.j}</TdSep>
                <td style={{ color: 'var(--text2)' }}>{s.win}</td>
                <td style={{ color: 'var(--text2)' }}>{s.nul}</td>
                <td style={{ color: 'var(--text2)' }}>{s.def}</td>
                <td style={{ color: s.diff > 0 ? 'var(--positive)' : s.diff < 0 ? 'var(--red)' : 'var(--text2)' }}>{sgn(s.diff)}</td>
                <td style={{ color: 'var(--text2)' }}>{s.bp}</td>
                <td><Badge relegated={i === 0}>{i === 0 ? 'Relégué' : 'Maintenu'}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </TblWrap>

      <Note>
        * calculé uniquement sur les matchs contre les équipes classées 6ᵉ à 10ᵉ de la poule (Art. 6b – Règlement CN U19 FFF 2025-2026)<br />
        Départage : points* → Carton Bleu → tirage au sort
      </Note>
    </>
  )
}

/* ── Carte relégué ───────────────────────────────────── */

const RelegCard = styled.div`
  background: rgba(255,85,51,0.06);
  border: 1px solid rgba(255,85,51,0.25);
  border-radius: var(--radius);
  padding: 22px 28px;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--green);
  }
`

const RelegTag = styled.div`
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--green);
  margin-bottom: 12px;
`

const RelegName = styled.div`
  font-family: 'Syne', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
`

const RelegGroup = styled.div`
  font-size: 11px;
  color: var(--text2);
  margin-bottom: 16px;
  letter-spacing: 0.06em;
`

const RelegStats = styled.div`display: flex; gap: 24px;`
const Rs = styled.div`text-align: center;`
const RsV = styled.div`font-size: 22px; font-weight: 500; color: var(--green);`
const RsL = styled.div`font-size: 10px; color: var(--text3); letter-spacing: 0.06em; margin-top: 3px;`

/* ── Table ───────────────────────────────────────────── */

const TblWrap = styled.div`overflow-x: auto; margin-bottom: 1rem;`

const ThSep = styled.th`border-left: 1px solid var(--border2) !important;`
const TdSep = styled.td`border-left: 1px solid var(--border2) !important;`

const Tn = styled.td`
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 13px;
  color: ${p => p.relegated ? 'var(--green)' : '#fff'};
`

const Badge = styled.span`
  display: inline-block;
  font-size: 10px;
  padding: 3px 10px;
  border-radius: 2px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 500;
  background: ${p => p.relegated ? 'rgba(255,85,51,0.12)' : 'transparent'};
  color: ${p => p.relegated ? 'var(--green)' : 'var(--text3)'};
  border: 1px solid ${p => p.relegated ? 'rgba(255,85,51,0.3)' : 'var(--border2)'};
`

const Note = styled.p`
  font-size: 11px;
  color: var(--text3);
  line-height: 1.8;
  letter-spacing: 0.03em;
`
