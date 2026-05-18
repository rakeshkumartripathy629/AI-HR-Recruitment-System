export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne','sans-serif'],
        dm: ['DM Sans','sans-serif'],
      },
      colors: {
        bg:       '#080c14',
        surface:  '#0d1420',
        surface2: '#111927',
        card:     '#0f1c2e',
        border:   '#1e2d42',
        accent:   '#00d4ff',
        accent2:  '#7c3aed',
        accent3:  '#10b981',
        danger:   '#f43f5e',
        warn:     '#f59e0b',
        muted:    '#6b7a99',
        htext:    '#e8f0fe',
      },
      animation: {
        'pulse-slow': 'pulse 1.5s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':    'fadeIn .3s ease',
        'slide-up':   'slideUp .4s ease',
      },
      keyframes: {
        fadeIn:  { from:{ opacity:0, transform:'translateY(8px)' }, to:{ opacity:1, transform:'none' } },
        slideUp: { from:{ opacity:0, transform:'translateY(20px)' }, to:{ opacity:1, transform:'none' } },
      }
    }
  },
  plugins: []
}
