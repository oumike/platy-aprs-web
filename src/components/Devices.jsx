import { useEffect, useState } from 'react'
import { releaseCatalog, latestDebUrl, REPO } from '../firmware.js'

// The newest .deb, for boards that install one instead of being flashed.
function useLatestDeb(enabled) {
  const [deb, setDeb] = useState(null)
  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    releaseCatalog()
      .then(c => { if (!cancelled) setDeb(latestDebUrl(c)) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [enabled])
  return deb
}

export default function Devices({ devices, title, intro }) {
  const deb = useLatestDeb(devices.some(d => d.deb))
  return (
    <section id="devices">
      <div className="container">
        <p className="eyebrow">Hardware</p>
        <h2>{title}</h2>
        <p className="measure">{intro}</p>

        <div className="grid device-grid">
          {devices.map((d) => (
            <article className="panel device" key={d.env}>
              <header className="device-head">
                <h3>
                  {d.link ? (
                    <a href={d.link} target="_blank" rel="noreferrer">
                      {d.name}
                    </a>
                  ) : (
                    d.name
                  )}
                </h3>
                <span className="device-env">{d.env}</span>
              </header>
              {d.desc && <p>{d.desc}</p>}
              <p className="device-foot">
                {d.chip && <span className="device-chip">{d.chip}</span>}
                {d.deb && (
                  <a
                    className="device-buy"
                    href={deb ? deb.href : `https://github.com/${REPO}/releases/latest`}
                    {...(deb ? { download: '' } : { target: '_blank', rel: 'noreferrer' })}
                  >
                    {deb ? `Download .deb (${deb.tag})` : 'Download .deb'} <span aria-hidden="true">↓</span>
                  </a>
                )}
                {d.buy && (
                  <a
                    className="device-buy"
                    href={d.buy.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Buy at {d.buy.seller} <span aria-hidden="true">→</span>
                  </a>
                )}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
