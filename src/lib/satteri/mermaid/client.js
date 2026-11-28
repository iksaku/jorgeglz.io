import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad: false,
  // Light theme using the site's Quiet journal palette.
  theme: 'base',
  themeVariables: {
    darkMode: false,
    background: '#ecefe7',
    fontFamily: 'var(--font-sans)',
    primaryColor: '#f7f6f2',
    primaryTextColor: '#292f2b',
    primaryBorderColor: '#646e66',
    secondaryColor: '#dce0d8',
    secondaryTextColor: '#292f2b',
    tertiaryColor: '#ecefe7',
    lineColor: '#434b45',
    textColor: '#292f2b',
    actorBkg: '#f7f6f2',
    actorBorder: '#646e66',
    actorTextColor: '#292f2b',
    signalColor: '#434b45',
    signalTextColor: '#292f2b',
    sequenceNumberColor: '#f7f6f2',
    activationBkgColor: '#dce0d8',
    noteBkgColor: '#dce0d8',
    noteTextColor: '#292f2b',
    noteBorderColor: '#646e66',
  },
})

// ClientRouter navigation does not fire window.load again.
document.addEventListener('astro:page-load', () => {
  mermaid.run({ querySelector: '.prose .mermaid' }).catch((error) => {
    console.error('[mermaid] Failed to render diagram:', error)
  })
})
