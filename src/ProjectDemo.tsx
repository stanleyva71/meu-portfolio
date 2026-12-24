import { useState } from 'react'
import {
  RotateCcw,
  Headphones,
  Keyboard,
  Mouse,
  Minus,
  Plus,
  ShoppingCart,
  ArrowRight,
  ArrowLeft,
  Boxes,
  Clock3,
  Send,
  CircleCheck,
  CirclePause,
  Layers,
  Package,
  Box,
  Workflow,
} from 'lucide-react'
import { useText } from './i18n'
import './demos.css'

function Cart({ quote }: { quote: boolean }) {
  const t = useText()
  const items = quote
    ? [t('Placa de PVC', 'PVC sheet'), t('Caixa plástica', 'Plastic bin'), t('Bandeja', 'Tray')]
    : [t('Teclado', 'Keyboard'), 'Mouse', t('Fone', 'Headset')]
  const icons = quote ? [Layers, Box, Package] : [Keyboard, Mouse, Headphones]
  const [counts, setCounts] = useState(quote ? [2, 0, 1] : [8, 2, 5])
  const [review, setReview] = useState(false)
  const total = counts.reduce((a, b) => a + b, 0)
  const low = counts.filter((n) => n <= 2).length

  function adjust(i: number, delta: number) {
    setCounts((prev) => prev.map((n, j) => (i === j ? Math.min(99, Math.max(0, n + delta)) : n)))
  }

  return (
    <>
      <div className="sample-title">
        {quote ? <ShoppingCart /> : <Boxes />}
        {quote
          ? review
            ? t('Resumo do pedido', 'Request summary')
            : t('Orçamento', 'Quote')
          : t('Estoque', 'Inventory')}
        <strong aria-live="polite">
          {total} {t('un.', 'pcs')}
        </strong>
      </div>
      <ul className="sample-list">
        {items.map((name, i) => {
          const Icon = icons[i]
          const n = counts[i]
          if (review && !n) return null
          return (
            <li key={i}>
              <Icon />
              {name}
              {!quote && n <= 2 && <span className="restock">{t('Repor', 'Low')}</span>}
              {review ? (
                <b>× {n}</b>
              ) : (
                <div className="stepper">
                  <button
                    aria-label={t('Diminuir ', 'Decrease ') + name}
                    disabled={!n}
                    onClick={() => adjust(i, -1)}
                  >
                    <Minus />
                  </button>
                  <span aria-live="polite" aria-atomic="true">
                    {n}
                  </span>
                  <button
                    aria-label={t('Aumentar ', 'Increase ') + name}
                    disabled={n === 99}
                    onClick={() => adjust(i, 1)}
                  >
                    <Plus />
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
      {quote ? (
        <button className="run" disabled={!total} onClick={() => setReview(!review)}>
          {review && <ArrowLeft />}
          {review
            ? t('Editar itens', 'Edit items')
            : total
              ? t('Revisar orçamento', 'Review quote')
              : t('Adicione um item', 'Add an item')}
          {!review && !!total && <ArrowRight />}
        </button>
      ) : (
        <div className="stock-note" aria-live="polite">
          {low ? (
            t('Repor com 2 unidades ou menos', 'Restock at 2 units or less')
          ) : (
            <>
              <CircleCheck />
              {t('Estoque em dia', 'Stock levels healthy')}
            </>
          )}
        </div>
      )}
    </>
  )
}

function Offers() {
  const t = useText()
  const [available, setAvailable] = useState(true)
  const [ran, setRan] = useState(false)
  return (
    <>
      <div className="sample-title">
        <Workflow />
        {t('Agendamento', 'Schedule')}
      </div>
      <div className="time-slots">
        <Clock3 />
        08:00 <i /> 14:00 <i /> 20:00
      </div>
      <button
        className="stock-switch"
        role="switch"
        aria-checked={available}
        onClick={() => {
          setAvailable(!available)
          setRan(false)
        }}
      >
        {t('Produto disponível', 'Product available')}
        <span />
      </button>
      <div className="message-preview" aria-live="polite">
        {!ran ? (
          t('Tente enviar a oferta com e sem estoque.', 'Try sending the offer with and without stock.')
        ) : available ? (
          <>
            <CircleCheck />
            {t('Prévia da oferta • Mouse por R$ 49,90', 'Offer preview • Mouse for R$ 49.90')}
          </>
        ) : (
          <>
            <CirclePause />
            {t('Envio bloqueado. O mouse esgotou.', 'Delivery blocked. The mouse is sold out.')}
          </>
        )}
      </div>
      <button className="run" onClick={() => setRan(true)}>
        <Send />
        {t('Simular envio', 'Simulate delivery')}
      </button>
    </>
  )
}

export type Simulation = 'estoque' | 'pavplas' | 'ofertas'

export function ProjectDemo({ kind, name }: { kind: Simulation; name: string }) {
  const t = useText()
  const [version, reset] = useState(0)
  return (
    <div
      className={'sandbox sample-' + kind}
      role="group"
      aria-label={t('Simulação de ', 'Simulation of ') + name}
    >
      <div className="sample-panel">
        <div className="sample-bar">
          <span>{t('Simulação local', 'Local simulation')}</span>
          <button
            aria-label={t('Reiniciar simulação', 'Reset simulation')}
            onClick={() => reset(version + 1)}
          >
            <RotateCcw />
          </button>
        </div>
        {kind === 'ofertas' ? (
          <Offers key={version} />
        ) : (
          <Cart key={version} quote={kind === 'pavplas'} />
        )}
      </div>
    </div>
  )
}
