import styled, { keyframes } from 'styled-components'

export default function Header({ onRefresh, loading, updatedAt }) {
  return (
    <HeaderEl>
      <div>
        <LogoTag>Fédération Française de Football · Saison 2025/2026</LogoTag>
        <H1>Pire <em>11ᵉ</em><br />CN U19</H1>
        <Sub>Art. 6b – Règlement CN U19 FFF 2025-2026 · 4 Poules</Sub>
        {updatedAt && <Meta>Données du {updatedAt}</Meta>}
      </div>
      <Controls>
        <Btn onClick={onRefresh} disabled={loading}>
          {loading ? 'Calcul en cours…' : 'Calculer le classement'}
        </Btn>
      </Controls>
    </HeaderEl>
  )
}

const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.2}`

const HeaderEl = styled.header`
  padding: 2.5rem 3rem 2rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
`

const LogoTag = styled.div`
  font-size: 10px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--green);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  &::before {
    content: '';
    width: 7px; height: 7px;
    background: var(--green);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--green);
    display: inline-block;
    animation: ${pulse} 2.5s ease-in-out infinite;
  }
`

const H1 = styled.h1`
  font-family: 'Syne', sans-serif;
  font-size: clamp(28px, 5vw, 52px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #fff;
  line-height: 1.05;
  em { color: var(--green); font-style: normal; }
`

const Sub = styled.div`
  font-size: 11px;
  color: var(--text2);
  margin-top: 8px;
  letter-spacing: 0.06em;
`

const Meta = styled.div`
  font-size: 11px;
  color: var(--text3);
  margin-top: 6px;
  letter-spacing: 0.05em;
`

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
`

const Btn = styled.button`
  font-family: 'DM Mono', monospace;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.06em;
  padding: 13px 28px;
  background: var(--green);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s;
  &:hover { filter: brightness(1.15); box-shadow: 0 6px 24px var(--green-glow); transform: translateY(-1px); }
  &:active { transform: translateY(0); }
  &:disabled { opacity: 0.35; cursor: not-allowed; transform: none; box-shadow: none; }
`
