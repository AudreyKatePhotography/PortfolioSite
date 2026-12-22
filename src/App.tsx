import { useEffect, useId, useRef, useState } from 'react'

const collections = [
  { slug: 'illustration', name: 'Illustration', note: 'Drawings & oddities', color: '#ead0d2', icon: 'eye', works: [
    { name: 'The Watcher', medium: 'Digital illustration', year: '2025', ink: '#bb9cfc', dark: '#251148', form: 'flower' },
    { name: 'Soft Signals', medium: 'Digital ink', year: '2025', ink: '#f9a7bb', dark: '#461335', form: 'rings' },
    { name: 'Night Garden', medium: 'Digital illustration', year: '2024', ink: '#c5e889', dark: '#203c28', form: 'flower', portrait: true },
  ] },
  { slug: 'mixed-media', name: 'Mixed media', note: 'Cut, paste, repeat', color: '#e8d9ad', icon: 'cut', works: [
    { name: 'Scraps of a Dream', medium: 'Digital collage', year: '2025', ink: '#ffd991', dark: '#623525', form: 'collage' },
    { name: 'Static Bloom', medium: 'Ink & collage', year: '2024', ink: '#fed1ea', dark: '#471d45', form: 'flower', portrait: true },
    { name: 'Paper Planets', medium: 'Paper collage', year: '2024', ink: '#a8d6fb', dark: '#16376a', form: 'collage' },
  ] },
  { slug: 'experiments', name: 'Experiments', note: 'Happy accidents', color: '#d6debf', icon: 'spark', works: [
    { name: 'Please Hold', medium: 'Generative study', year: '2025', ink: '#fdad9e', dark: '#531b2a', form: 'rings' },
    { name: 'False Orbit', medium: 'Vector study', year: '2025', ink: '#d7fa76', dark: '#2b3920', form: 'rings', portrait: true },
    { name: 'Out of Register', medium: 'Digital assemblage', year: '2024', ink: '#c0a2f9', dark: '#322254', form: 'collage' },
  ] },
] as const

type Work = typeof collections[number]['works'][number] & {
  portrait?: boolean
  image?: { src: string; alt: string }
}
type IconName = 'eye' | 'cut' | 'spark' | 'diagonal' | 'left' | 'right' | 'close'
const number = (n: number) => String(n).padStart(2, '0')
const positions = [[94, 95], [536, 86], [544, 290], [127, 294], [173, 85], [463, 311], [471, 118], [211, 252], [357, 49], [87, 215], [360, 311], [575, 200]]

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    eye: 'M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    cut: 'M3 3h12v12H3z M9 9h12v12H9z M5 19l14-14',
    spark: 'M12 1v22M1 12h22M4 4l16 16M20 4 4 20',
    diagonal: 'M5 19 19 5M6 5h13v13',
    left: 'M20 12H4m7-7-7 7 7 7',
    right: 'M4 12h16m-7-7 7 7-7 7',
    close: 'm5 5 14 14M19 5 5 19',
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Artwork({ work }: { work: Work }) {
  const id = useId()
  const [failedImage, setFailedImage] = useState<string>()
  const ref = (name: string) => `url(#${id}-${name})`
  const [width, height] = work.portrait ? [400, 560] : [640, 400]
  const orbitTransform = work.portrait ? 'translate(200 280) rotate(90) scale(.94) translate(-325 -200)' : undefined
  const image = work.image

  if (image && failedImage !== image.src) {
    return <img src={image.src} alt={image.alt} onError={() => setFailedImage(image.src)} className="block h-full w-full object-contain" draggable={false} />
  }
  if (image) {
    return <div role="img" aria-label={`${work.name}: image unavailable`} className="grid h-full place-items-center p-4 text-center font-mono text-sm text-muted">Artwork image unavailable.</div>
  }

  return (
    <svg className="block h-full w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${work.name}, ${work.medium.toLowerCase()}`}>
      <defs>
        <radialGradient id={`${id}-bg`}><stop stopColor={work.ink} /><stop offset="1" stopColor={work.dark} /></radialGradient>
        <linearGradient id={`${id}-petal`} x1="0%" y1="100%" x2="80%" y2="15%"><stop stopColor="#170f27" /><stop offset=".47" stopColor={work.dark} /><stop offset=".83" stopColor={work.ink} /><stop offset="1" stopColor="#fff4ff" /></linearGradient>
        <radialGradient id={`${id}-eye`} cx=".38" cy=".29" r=".72"><stop stopColor="#fff7ff" /><stop offset=".57" stopColor={work.ink} /><stop offset="1" stopColor={work.dark} /></radialGradient>
        <pattern id={`${id}-dots`} width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#160e22" opacity=".48" /></pattern>
        <filter id={`${id}-noise`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch" /></filter>
      </defs>
      <rect width={width} height={height} fill={ref('bg')} />
      <rect width={width} height={height} fill={ref('dots')} />
      <g fill="none" stroke={work.ink} strokeWidth=".8" opacity=".7" transform={orbitTransform}>
        <ellipse cx="325" cy="200" rx="228" ry="111" transform="rotate(-17 325 200)" />
        <ellipse cx="325" cy="200" rx="246" ry="92" transform="rotate(19 325 200)" strokeDasharray="2 5" />
        <circle cx="325" cy="199" r="145" strokeDasharray="1 5" />
      </g>
      <path d={`M35 54V31h22M${width - 57} 31h22v23M35 ${height - 55}v23h22M${width - 57} ${height - 32}h22v-23`} fill="none" stroke={work.ink} strokeWidth=".8" opacity=".7" />
      <g fill="#fff0ff" transform={orbitTransform}>{positions.map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 1.1 : .52})`} d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" />)}</g>
      <g transform={work.portrait ? 'translate(-120 80)' : undefined}>
      {work.form === 'flower' && <>
        <g transform="translate(328 174) rotate(-11)">
          <path d="M2 14C18 75-39 110-14 198" fill="none" stroke="#241333" strokeWidth="12" />
          <path d="M2 14C18 75-39 110-14 198" fill="none" stroke={work.ink} strokeWidth="2" />
          <path d="M-17 139C-48 87-96 103-121 79C-116 125-74 160-17 139ZM-20 168C25 113 72 145 109 111C91 170 26 191-20 168Z" fill={ref('petal')} stroke={work.ink} strokeWidth="1" />
          <path d="M-110 91Q-64 129-17 139M-20 168Q62 160 103 121" fill="none" stroke={work.ink} />
          {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`rotate(${i * 32.73}) scale(${i % 2 ? .87 : 1.04})`}>
            <path d="M-18 1C-23-28-59-62-46-99C-40-120-17-145 0-136C19-153 46-117 47-95C50-57 27-23 17 1Z" fill={ref('petal')} stroke={work.ink} strokeWidth="1.15" />
            {[0, 1, 2, 3, 4, 5, 6].map(line => <path key={line} d={`M${(line - 3) * 5} -17Q${(line - 3) * 11} -69 ${line * 10 - 29} ${-128 + Math.abs(3 - line) * 6}`} fill="none" stroke="#f7dfff" strokeWidth=".65" opacity=".52" />)}
          </g>)}
          <ellipse rx="69" ry="56" fill="#20122f" stroke={work.ink} strokeWidth="3" />
          <path d="M-65 3Q-9-77 65-2Q10 68-65 3Z" fill={ref('eye')} stroke="#f7dcff" strokeWidth="2" />
          <circle cy="-4" r="33" fill={work.dark} stroke="#fff0ff" strokeWidth="2" />
          <circle cy="-4" r="27" fill="none" stroke={work.ink} strokeWidth="6" strokeDasharray="1 2" />
          <circle cy="-4" r="17" fill="#110d16" /><circle cx="-9" cy="-13" r="7" fill="#fff6ff" /><circle cx="9" cy="8" r="3" fill={work.ink} />
        </g>
      </>}
      {work.form === 'rings' && <g transform="translate(320 202) rotate(-24)">
        {Array.from({ length: 27 }, (_, i) => <ellipse key={i} cy={i * 3-38} rx={148 - i * 2.1} ry={79 + i * .4} transform={`rotate(${i * 7})`} fill="none" stroke={i % 3 ? work.ink : '#fff0ff'} strokeWidth={i % 4 ? 1.2 : 2.2} />)}
        <circle r="40" fill={ref('eye')} stroke="#fff0ff" strokeWidth="2" /><circle cx="4" cy="-4" r="17" fill={work.dark} /><circle cx="-2" cy="-10" r="4" fill="white" />
      </g>}
      {work.form === 'collage' && <g transform="translate(320 200)">
        <path d="m-170-97 186-48 150 60-32 174-186 52-110-61Z" fill="#f5e7d6" />
        <path d="m-146-51 230-66 41 167-210 69Z" fill={work.dark} transform="rotate(13)" />
        <circle cx="-22" cy="-8" r="87" fill={ref('eye')} />
        <path d="m-149 62 302-117-23 78-228 76Z" fill={work.ink} />
        <circle cx="66" cy="-35" r="48" fill={ref('dots')} stroke="#f5e7d6" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-108 + i * 16} ${78 - i * 6}l42-25`} stroke={work.dark} />)}
      </g>}
      </g>
      <rect width={width} height={height} filter={ref('noise')} opacity=".36" className="mix-blend-soft-light" />
      <rect width={width} height={height} fill={ref('dots')} opacity=".34" />
    </svg>
  )
}

const control = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-berry text-berry transition-colors hover:bg-berry hover:text-stock'
const home = import.meta.env.BASE_URL
const galleryUrl = (slug: string) => `${home}gallery/${slug}`

function StudioCollage() {
  const [photoFailed, setPhotoFailed] = useState(false)
  return (
    <div className="relative mx-auto aspect-[1.24] w-full max-w-[560px] sm:aspect-[1.38]">
      <div aria-hidden="true" className="absolute inset-[12%_4%_10%_15%] rotate-[7deg] border border-[#e3d3be] bg-[#e9ddc8] bg-[linear-gradient(#b5a58f55_1px,transparent_1px),linear-gradient(90deg,#b5a58f55_1px,transparent_1px)] bg-size-[15px_15px] shadow-sm" />
      <div aria-hidden="true" className="absolute inset-[9%_21%_16%_5%] -rotate-[10deg] bg-[#c98598] [clip-path:polygon(0_2%,25%_1%,42%_3%,62%_0,100%_1%,99%_95%,89%_98%,62%_97%,43%_100%,30%_97%,0_100%)]" />
      <figure className="absolute top-[9%] left-[10%] w-[72%] -rotate-[6deg] bg-stock p-2 shadow-[2px_5px_13px_#492c2f42] sm:p-3">
        {photoFailed ? <div role="img" aria-label="Studio photograph unavailable" className="grid aspect-[4/3] place-items-center bg-rose px-2 text-center text-sm text-ink">Studio photograph unavailable.</div> :
          <img src={`${home}max-in-studio.jpg`} alt="Black-and-white photograph of Max leaning on a printmaking table" width="1000" height="750" onError={() => setPhotoFailed(true)} className="block aspect-[4/3] w-full object-cover" />}
        <figcaption className="pt-0.5 font-hand text-xl leading-none text-berry sm:pt-1.5 sm:text-[1.75rem]">me, in my natural habitat</figcaption>
        <span aria-hidden="true" className="absolute -top-[5%] left-[28%] h-[11%] w-[43%] rotate-[8deg] bg-[#ded09bbf] [clip-path:polygon(3%_0,98%_4%,96%_20%,100%_44%,97%_64%,100%_100%,0_97%,3%_74%,0_53%)]" />
      </figure>
      <a href={galleryUrl(collections[0].slug)} aria-label="View The Watcher in the Illustration gallery" className="group absolute right-[3%] bottom-[8%] w-[35%] rotate-[9deg] bg-stock p-1.5 text-berry shadow-[2px_5px_13px_#492c2f45] transition-transform hover:rotate-[4deg] sm:p-2">
        <div className="aspect-[1.6]"><Artwork work={collections[0].works[0]} /></div>
        <span className="flex items-center justify-between gap-1 pt-1 font-hand text-lg leading-none sm:text-[1.45rem]">The Watcher <Icon name="diagonal" className="size-3.5 shrink-0" /></span>
      </a>
      <svg aria-hidden="true" viewBox="0 0 84 84" className="pointer-events-none absolute top-[5%] right-[4%] w-[16%] rotate-[14deg] drop-shadow-[2px_3px_0_#76283f45]">
        <path d="m40 3 13 24 28 1-19 20 7 28-26-12-24 15 3-29L1 32l28-5Z" fill="#f5df9f" stroke="#76283f" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M35 39v3m14-3v3m-15 7q9 11 18-1" fill="none" stroke="#76283f" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function GalleryPage({ index }: { index: number }) {
  const collection = collections[index]
  const [slide, setSlide] = useState(0)
  const [direction, setDirection] = useState(1)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const current = collection.works[slide]
  const count = collection.works.length

  function move(step: number) {
    setDirection(step)
    setSlide(position => (position + step + count) % count)
  }

  useEffect(() => {
    document.title = `${collection.name} — Odd Works`
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const step = event.key === 'ArrowLeft' ? -1 : 1
      setDirection(step)
      setSlide(position => (position + step + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [collection.name, count])

  return (
    <section aria-labelledby="collection-title" className="py-6 sm:py-9">
      <a href={`${home}#galleries`} className="inline-flex min-h-11 items-center gap-2 font-mono text-sm uppercase text-berry hover:underline"><Icon name="left" className="size-4" /> All galleries</a>
      <div className="mt-5 grid gap-7 lg:grid-cols-[.68fr_1.32fr] lg:items-start lg:gap-12">
        <header className="min-w-0 text-berry lg:pt-4">
          <p style={{ backgroundColor: collection.color }} className="inline-flex -rotate-2 items-center gap-3 px-3 py-2 font-mono text-sm tracking-wider uppercase"><Icon name={collection.icon} className="size-5" /> Collection / {number(index + 1)}</p>
          <h1 id="collection-title" className="mt-5 font-display text-[clamp(2.8rem,5vw,4.6rem)] leading-[.95] font-medium tracking-[-.045em]">{collection.name}</h1>
          <p className="mt-3 font-hand text-3xl">{collection.note}</p>
          <p className="mt-3 font-mono text-sm text-muted">{number(count)} WORKS</p>
        </header>
        <figure aria-label={`${collection.name} artwork carousel`} className="min-w-0">
          <div style={{ backgroundColor: collection.color }} className="h-[clamp(16rem,88vw,30rem)] touch-pan-y select-none overflow-hidden border-[8px] border-stock p-3 shadow-[1px_4px_12px_#492c2f25] sm:border-[12px] sm:p-5 lg:h-[clamp(24rem,57svh,35rem)]" onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return
            pointer.current = { x: event.clientX, y: event.clientY }
            event.currentTarget.setPointerCapture(event.pointerId)
          }} onPointerCancel={() => { pointer.current = null }} onPointerUp={event => {
            if (!event.isPrimary || !pointer.current) return
            const dx = event.clientX - pointer.current.x
            const dy = event.clientY - pointer.current.y
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
            pointer.current = null
          }}>
            <div key={slide} className={`h-full ${direction < 0 ? 'animate-slide-back' : 'animate-slide-in'}`}><Artwork work={current} /></div>
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            <div aria-live="polite" aria-atomic="true"><h2 className="font-display text-2xl font-semibold text-berry">{current.name}</h2><p className="font-mono text-sm text-muted">{current.medium} / {current.year}</p><span className="sr-only">Artwork {slide + 1} of {count}</span></div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Previous artwork" className={control}><Icon name="left" className="size-5" /></button>
              <span aria-hidden="true" className="font-mono text-sm text-muted">{number(slide + 1)} / {number(count)}</span>
              <button type="button" onClick={() => move(1)} aria-label="Next artwork" className={control}><Icon name="right" className="size-5" /></button>
            </div>
          </figcaption>
        </figure>
      </div>
      <nav aria-label="Other galleries" className="mt-8 flex flex-wrap gap-x-7 gap-y-1 border-t border-line pt-3 sm:mt-10">
        {collections.filter(entry => entry !== collection).map(entry => (
          <a key={entry.slug} href={galleryUrl(entry.slug)} className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-berry uppercase hover:underline">{entry.name} <Icon name="diagonal" className="size-4" /></a>
        ))}
      </nav>
    </section>
  )
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const index = collections.findIndex(entry => galleryUrl(entry.slug) === window.location.pathname.replace(/\/+$/, ''))

  useEffect(() => {
    if (index < 0 && window.location.hash === '#galleries') {
      document.getElementById('galleries')?.scrollIntoView()
    }
  }, [index])

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1320px] flex-col px-5 sm:px-10 lg:px-16">
      <header className="flex min-h-[70px] items-center justify-between gap-3 border-b border-berry/45 text-berry">
        <a href={home} aria-label="Max Ink home" className="flex min-h-11 items-center gap-2.5 font-display text-[27px] leading-none font-semibold italic"><span className="grid size-8 -rotate-6 place-items-center rounded-full border border-berry"><Icon name="spark" className="size-4" /></span> max ink</a>
        <span aria-hidden="true" className="hidden font-mono text-sm tracking-wider uppercase md:block">The sketchbook files</span>
        <nav aria-label="Main navigation" className="flex items-center gap-5 font-mono text-sm uppercase sm:gap-8">
          <a href={index >= 0 ? `${home}#galleries` : '#galleries'} className="flex min-h-11 items-center underline decoration-berry/55 underline-offset-4 hover:decoration-berry">Work</a>
          <button type="button" onClick={event => { opener.current = event.currentTarget; dialog.current?.showModal() }} className="min-h-11 cursor-pointer uppercase hover:underline hover:underline-offset-4">About</button>
        </nav>
      </header>

      <main className="flex-1">
        {index >= 0 ? <GalleryPage index={index} /> : <>
        <section aria-labelledby="hero-title" className="grid items-center gap-3 pt-9 pb-5 md:grid-cols-[.87fr_1.13fr] md:gap-5 md:pt-9 md:pb-7 lg:gap-11">
          <div className="relative z-10 md:pb-4">
            <div className="mb-4 inline-block -rotate-2 bg-berry px-3 py-1.5 font-mono text-sm tracking-wider text-stock uppercase">A portfolio by Max Ink</div>
            <h1 id="hero-title" className="font-display text-[clamp(4.5rem,13vw,8.6rem)] leading-[.78] font-medium tracking-[-.065em] text-berry md:text-[clamp(5.35rem,10vw,8.35rem)]">Odd<br /><span className="italic">Works</span>.</h1>
            <p className="mt-6 max-w-[320px] text-[17px] leading-relaxed text-muted sm:text-lg">Art student, professional doodler, and collector of weird little ideas.</p>
            <a href="#galleries" className="mt-4 inline-flex min-h-12 items-center gap-3 border-b border-berry font-mono text-sm font-semibold text-berry uppercase transition-colors hover:bg-rose/55">Flip through the work <Icon name="right" className="size-4" /></a>
          </div>
          <StudioCollage />
        </section>

        <section id="galleries" aria-labelledby="gallery-title" className="scroll-mt-5 border-t border-berry/45 pt-4 pb-10">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="gallery-title" className="font-display text-4xl leading-none font-semibold tracking-tight text-berry sm:text-[2.8rem]">Selected work</h2>
            <span className="font-hand text-2xl font-semibold text-berry">pick a little rabbit hole ↓</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {collections.map((entry, index) => (
              <a key={entry.slug} href={galleryUrl(entry.slug)} style={{ backgroundColor: entry.color }} className="group relative block border border-berry/20 p-3 text-berry shadow-[2px_3px_0_#76283f20] transition-transform hover:-translate-y-1">
                <span className="mb-2 flex items-center justify-between font-mono text-sm font-medium uppercase"><span>File {number(index + 1)}</span><Icon name={entry.icon} className="size-5" /></span>
                <span className="block aspect-[1.6] border-4 border-stock" aria-hidden="true"><Artwork work={entry.works[0]} /></span>
                <span className="mt-3 flex items-end justify-between gap-2">
                  <span><span className="block font-display text-[clamp(1.45rem,2.75vw,2.35rem)] leading-[1.05] font-semibold tracking-[-.035em]">{entry.name}</span><span className="mt-0.5 block font-hand text-xl leading-tight text-ink">{entry.note}</span></span>
                  <Icon name="diagonal" className="mb-0.5 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
        </>}
      </main>
      <footer className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line py-3 font-mono text-sm text-muted"><span>© {new Date().getFullYear()} MAX INK</span><span className="font-hand text-2xl text-berry">made with ink & a little glue <span aria-hidden="true">✳</span></span></footer>

      <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => opener.current?.focus()} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[700px] overflow-auto border border-berry bg-stock p-0 text-ink shadow-xl backdrop:bg-ink/65">
        <div className="p-4 sm:p-6">
          <header className="mb-4 flex items-center justify-between gap-3">
            <div><p className="font-mono text-sm text-berry uppercase">A little introduction</p><h2 id="dialog-title" className="font-display text-4xl font-semibold tracking-tight text-berry sm:text-5xl">Hey, I’m Max.</h2></div>
            <button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label="Close dialog" className={control}><Icon name="close" className="size-5" /></button>
          </header>
          <div className="border-t border-line pt-5 pb-3 text-lg leading-relaxed text-muted"><p className="max-w-[54ch]">I’m an art student who likes making things that are a little off. Give me a sketchbook, a pile of paper scraps, or a shape that refuses to behave, and I’ll be busy all afternoon.</p><p className="mt-4 max-w-[54ch]">This is where my favorite drawings, collages, and happy accidents live.</p></div>
        </div>
      </dialog>
    </div>
  )
}
