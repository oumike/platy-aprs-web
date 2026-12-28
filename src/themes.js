// Site palette. platy-aprs has no theme picker on the device — its LVGL UI
// uses one fixed set of colors (src/ui/ui.cpp) — so the dark and light palettes
// are those colors (warm brown/orange dark, grey light, orange accent).
//
// The keys are the CSS custom properties styles.css (shared with
// camillia-mt-web) is written against; applyTheme() writes them on <html>.

const DARK = {
  bgMain:      '#2f2519',
  statusTop:   '#352b1f',
  statusBg:    '#3a3026',
  panelBg:     '#4a3f35',
  panelAlt:    '#3a3026',
  panelStrong: '#6e5e50',
  tabActive:   '#ff9a2e',
  tabUnread:   '#ffb347',
  tabIdle:     '#3a3026',
  divider:     '#4a3f35',
  dividerHi:   '#6e5e50',
  inputBg:     '#3a3026',
  inputTop:    '#352b1f',
  accent:      '#d96c00',
  textMain:    '#ede6df',
  textDim:     '#9aa4b2',
  textOnAccent:'#000000',
  selectBg:    '#6e5e50',
}

const LIGHT = {
  bgMain:      '#dde0e4',
  statusTop:   '#e8eaee',
  statusBg:    '#c6ccd3',
  panelBg:     '#eef0f3',
  panelAlt:    '#c6ccd3',
  panelStrong: '#b5bcc5',
  tabActive:   '#d96c00',
  tabUnread:   '#c77700',
  tabIdle:     '#c6ccd3',
  divider:     '#b5bcc5',
  dividerHi:   '#9aa0a8',
  inputBg:     '#c6ccd3',
  inputTop:    '#e8eaee',
  accent:      '#d96c00',
  textMain:    '#1e242c',
  textDim:     '#5f6b7a',
  textOnAccent:'#000000',
  selectBg:    '#b5bcc5',
}

export function applyTheme(rootEl, mode) {
  const palette = mode === 'light' ? LIGHT : DARK
  for (const [key, value] of Object.entries(palette)) {
    rootEl.style.setProperty('--' + key.replace(/[A-Z]/g, ch => '-' + ch.toLowerCase()), value)
  }
  rootEl.dataset.mode = mode === 'light' ? 'light' : 'dark'
}
