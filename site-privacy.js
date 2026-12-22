// Website consent is separate from the optional in-app race reports.
(() => {
  const script = document.currentScript
  const token = script.dataset.site
  const kind = script.dataset.game
  if (!token || document.getElementById('web-choice')) return
  const key = 'web-metrics.v1'
  function read() {
    try {
      const item = JSON.parse(localStorage.getItem(key))
      if (item?.expires > Date.now() && typeof item.allow === 'boolean') return item.allow
    } catch {}
  }
  let loaded = false
  function load() {
    if (loaded || document.querySelector('script[data-cf-beacon]')) return
    const beacon = document.createElement('script')
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
    beacon.dataset.cfBeacon = JSON.stringify({token})
    beacon.referrerPolicy = 'strict-origin'
    loaded = true
    document.head.append(beacon)
  }
  const styles = document.createElement('style')
  styles.textContent = `
    #web-choice{position:fixed;inset:0;box-sizing:border-box;width:min(440px,calc(100vw - 28px));height:fit-content;max-height:calc(100dvh - 28px - env(safe-area-inset-top) - env(safe-area-inset-bottom));overflow:auto;overscroll-behavior:contain;margin:auto;padding:clamp(15px,5vw,24px);color:#fff4dc;background:#091c30;border:2px solid #6cc9ce;border-radius:16px;box-shadow:0 6px 0 #04111d,0 20px 60px #0009;text-align:left;text-transform:none;font:15px/1.45 system-ui;letter-spacing:normal;touch-action:pan-y;color-scheme:dark}
    #web-choice:not([open]){display:none}
    #web-choice::backdrop{background:#010a18b8}
    #web-choice strong{outline:none;display:block;color:#ffca66;font:bold 22px/1.1 system-ui;margin:0 0 10px}
    #web-choice p{color:#e1eff8;font:inherit;margin:0 0 12px}
    #web-choice details{font:14px/1.4 system-ui;margin-bottom:16px}
    #web-choice summary,#web-choice a{cursor:pointer;color:#79e8e7;text-decoration:underline}
    #web-choice div{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    #web-choice summary{width:fit-content;padding:10px 0;min-height:40px;list-style-position:inside}
    #web-choice details{margin:-6px 0 12px}
    #web-choice details[open]{margin-bottom:20px}
    #web-choice summary:focus-visible,#web-choice a:focus-visible{outline:2px solid white;outline-offset:3px}
    #web-choice p{text-wrap:pretty}
    #web-choice button{position:static;width:auto;min-width:0;height:auto;min-height:48px;display:block;margin:0;padding:7px 4px;background:#1a455e;color:white;font:700 14px/1.2 system-ui;border:1px solid #86dfe4;border-radius:8px;cursor:pointer;text-transform:none;box-shadow:none}
    #web-choice button:focus-visible{outline:3px solid white;outline-offset:3px}
    #web-choice #accept-web{display:flex;align-items:center;justify-content:center;gap:7px;color:#221407;background:linear-gradient(#ffe481,#ffbf38 62%,#ffa72b);border:1px solid #fff1a1;box-shadow:inset 0 -4px 0 #e18b19,0 3px 0 #060e20;font-size:16px}
    #web-choice #accept-web svg{display:block;width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    #web-choice #essential{box-shadow:inset 0 -4px 0 #07152755,0 3px 0 #060e20}
    #web-choice button:active{transform:translateY(2px)}
    @media(hover:hover){#web-choice button:hover{filter:brightness(1.13)}}
    @media(max-height:440px){
      #web-choice{width:min(550px,calc(100vw - 36px));padding:14px 18px;font-size:14px}
      #web-choice details{margin-bottom:7px}
      #web-choice strong{margin-bottom:5px}
      #web-choice p{margin-bottom:6px}
    }
    #web-choice[data-game=wm]{background:#1b1729;border:3px solid #ffa841;border-radius:0}
    #web-choice[data-game=wm] strong{font:32px/1 Race,monospace;text-transform:uppercase}
    #web-choice[data-game=wm] button{border-radius:0;background:#30293f}
    #pause:not([hidden])~#web-settings{display:none}
    #web-settings.link{cursor:pointer;font:inherit;background:none;color:inherit;padding:5px 0;min-height:44px;border:none;text-decoration:underline}
    #web-settings.float{position:fixed;z-index:200;bottom:max(7px,env(safe-area-inset-bottom));left:max(7px,env(safe-area-inset-left));background:#021626dc;color:#e3fcff;cursor:pointer;padding:7px;border-radius:50%;border:1px solid #97c5d5}
    #web-settings svg{display:block;margin:auto}
  `
  document.head.append(styles)
  const dialog = document.createElement('dialog')
  dialog.id = 'web-choice'
  dialog.dataset.game = kind
  dialog.setAttribute('aria-labelledby','privacy-heading')
  dialog.innerHTML = `<strong id="privacy-heading" tabindex="-1" autofocus>Web privacy</strong>
    <p>Help us improve the site with Cloudflare Web Analytics. It counts visits and measures load times without tracking cookies. Either choice lets you play.</p>
    <details><summary>What’s shared and stored</summary>
      Cloudflare handles network addresses for delivery and security. With your permission it measures page paths, referring sites, browser type, country and performance. We use these reports to improve the site. Your choice stays in this browser for 180 days, separate from local game saves and any iPhone settings. Reopen Web privacy here to change it.
      <a target="_blank" rel="noopener noreferrer" href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy</a> · <a href="mailto:velislav@gerov.dev">Contact</a>
    </details>
    <div><button type="button" id="essential">Essential only</button><button type="button" id="accept-web" aria-label="Accept analytics"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 11l5 5L19 5"/></svg>Accept</button></div>`
  document.body.append(dialog)
  const open = document.createElement('button')
  open.id='web-settings'
  open.title='Web privacy'
  open.setAttribute('aria-label','Web privacy')
  open.type='button'
  const footer = document.querySelector('footer:not(#game-credit)')
  const nav = kind==='wm' && document.getElementById('pause')?.parentElement
  open.className=nav?'':footer?'link':'float'
  open.innerHTML=footer?'Web privacy':'<svg width="20" height="22" viewBox="0 0 20 22" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 0 19 4v6q0 7-9 12Q1 17 1 10V4zm0 3L4 6v4q0 5 6 9 6-4 6-9V6zM9 6h2v2H9zm0 4h2v5H9z"/></svg>'
  ;(nav || footer || document.body).append(open)
  open.onclick=()=>{
    const choice=read()
    dialog.querySelector('strong').textContent=choice===undefined?'Web privacy':choice?'Web analytics on':'Essential only'
    dialog.querySelector('details').open=false
    dialog.showModal()
    dialog.scrollTop=0
  }
  function save(allow){
    try{localStorage.setItem(key,JSON.stringify({allow,expires:Date.now()+180*86400000}))}catch{}
    dialog.close()
    if(allow)load()
    else if(loaded)location.reload()
  }
  dialog.querySelector('#essential').onclick=()=>save(false)
  dialog.querySelector('#accept-web').onclick=()=>save(true)
  dialog.addEventListener('keydown',e=>e.stopPropagation())
  window.addEventListener('storage',e=>{if(loaded && (!e.key||e.key===key) && !read()) location.reload()})
  if(read()) load()
  else if(read()===undefined && !location.pathname.includes('privacy')) open.onclick()
})()
