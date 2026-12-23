import { useEffect, useRef } from 'react'

// The Attaky Mesh Deck takes swappable LoRa modules. The firmware finds the
// Junior or a Pager on its own; only the 1W needs telling which Pager it is.
// Mirrors the Mesh Deck section of docs/USAGE.md in platy-aprs. Opened from the
// flasher when the Mesh Deck is picked; styled and keyed like the release notes
// modal there.
const ITEMS = [
  {
    title: 'Detected at boot',
    body: <>Fit the <strong>LoRa Junior</strong>, <strong>LoRa Pager</strong> or <strong>LoRa Pager 1W</strong> and turn the device on. Platy finds which kind is fitted by itself. A Pager also turns on its buzzer (alert sounds), its vibration motor (the <strong>Vibrate</strong> setting) and its microSD slot.</>,
  },
  {
    title: 'Pager 1W: set LoRa module',
    body: <>The two Pagers look the same to the device, so on a 1W go to Settings › Connections › LoRa and set <strong>LoRa module</strong> to <strong>Pager 1W</strong>, or set it on the Radio tab of the web page. The 1W adds an amplifier of about 8 dB.</>,
  },
  {
    title: 'Pager 1W: High power',
    body: <>On a Pager 1W the TX power setting becomes a single <strong>High power</strong> switch. Off, the default, transmits at about 22 dBm, the standard Pager’s power, for longer battery life and less heat. On transmits at about 30 dBm (1 W). Config exports carry it as <span className="kbd">lora.highPower</span>.</>,
  },
  {
    title: 'Vibrate',
    body: <>With a Pager fitted, Settings shows <strong>Vibrate</strong> (on by default): the motor buzzes for new messages, even with the alert sound off. The web page has it on the Device tab.</>,
  },
  {
    title: 'microSD on a Pager',
    body: <>The Pager’s slot gives the Mesh Deck offline map tiles, the packet log and SD backups. Insert the card before turning the device on; Platy keeps looking for a card for a short while after boot, then only when something needs it.</>,
  },
]

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
const TITLE = 'Mesh Deck LoRa Modules'

export default function MeshDeckModules({ onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const returnTo = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = e => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const items = panelRef.current?.querySelectorAll(FOCUSABLE)
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      returnTo?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="flasher-notes-modal"
      role="dialog"
      aria-modal="true"
      aria-label={TITLE}
      onClick={onClose}
    >
      <div
        className="flasher-notes-modal-panel"
        ref={panelRef}
        onClick={e => e.stopPropagation()}
      >
        <div className="flasher-notes-modal-head">
          <strong>{TITLE}</strong>
          <div className="flasher-notes-modal-actions">
            <button
              type="button"
              ref={closeRef}
              className="flasher-notes-modal-close"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
        <div className="docs-modal-body">
          <p className="measure">The Attaky Mesh Deck takes the LoRa Junior, LoRa Pager or LoRa Pager 1W expansion.</p>
          <div className="grid feature-grid">
            {ITEMS.map(i => (
              <div className="panel" key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
