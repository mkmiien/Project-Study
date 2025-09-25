// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import React, { useEffect, useRef, useState } from 'react'
// import './GooeyNav.css'

// interface GooeyNavItem {
//   label: string
//   href: string
// }

// export interface GooeyNavProps {
//   items: GooeyNavItem[]
//   animationTime?: number
//   particleCount?: number
//   particleDistances?: [number, number]
//   particleR?: number
//   timeVariance?: number
//   colors?: number[]
//   initialActiveIndex?: number
// }

// const GooeyNav: React.FC<GooeyNavProps> = ({
//   items,
//   animationTime = 600,
//   particleCount = 15,
//   particleDistances = [90, 10],
//   particleR = 100,
//   timeVariance = 300,
//   colors = [1, 2, 3, 1, 2, 3, 1, 4],
//   initialActiveIndex = 0,
// }) => {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const navRef = useRef<HTMLUListElement>(null)
//   const filterRef = useRef<HTMLSpanElement>(null)
//   const textRef = useRef<HTMLSpanElement>(null)

//   const pathname = usePathname()

//   // hàm clean bỏ slash cuối + query
//   const clean = (url: string) => {
//     if (!url) return '/'
//     return url.replace(/\/+$/, '').split('?')[0] || '/'
//   }

//   // xác định active ban đầu theo URL
//   const initialIndex = React.useMemo(() => {
//     const idx = items.findIndex((i) => clean(i.href) === clean(pathname))
//     return idx >= 0 ? idx : 0
//   }, [pathname, items])

//   const [activeIndex, setActiveIndex] = useState<number>(initialIndex)

//   // cập nhật khi pathname đổi
//   useEffect(() => {
//     const idx = items.findIndex((i) => clean(i.href) === clean(pathname))
//     setActiveIndex(idx >= 0 ? idx : 0)
//   }, [pathname, items])

//   const noise = (n = 1) => n / 2 - Math.random() * n

//   const getXY = (
//     distance: number,
//     i: number,
//     total: number,
//   ): [number, number] => {
//     const angle = ((360 + noise(8)) / total) * i * (Math.PI / 180)
//     return [distance * Math.cos(angle), distance * Math.sin(angle)]
//   }

//   const createParticle = (
//     i: number,
//     t: number,
//     d: [number, number],
//     r: number,
//   ) => {
//     const rotate = noise(r / 10)
//     return {
//       start: getXY(d[0], particleCount - i, particleCount),
//       end: getXY(d[1] + noise(7), particleCount - i, particleCount),
//       time: t,
//       scale: 1 + noise(0.2),
//       color: colors[Math.floor(Math.random() * colors.length)],
//       rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10,
//     }
//   }

//   const makeParticles = (el: HTMLElement) => {
//     const d: [number, number] = particleDistances
//     const r = particleR
//     const bubbleTime = animationTime * 2 + timeVariance
//     el.style.setProperty('--time', `${bubbleTime}ms`)

//     for (let i = 0; i < particleCount; i++) {
//       const t = animationTime * 2 + noise(timeVariance * 2)
//       const p = createParticle(i, t, d, r)
//       el.classList.remove('active')

//       setTimeout(() => {
//         const particle = document.createElement('span')
//         const point = document.createElement('span')
//         particle.classList.add('particle')
//         particle.style.setProperty('--start-x', `${p.start[0]}px`)
//         particle.style.setProperty('--start-y', `${p.start[1]}px`)
//         particle.style.setProperty('--end-x', `${p.end[0]}px`)
//         particle.style.setProperty('--end-y', `${p.end[1]}px`)
//         particle.style.setProperty('--time', `${p.time}ms`)
//         particle.style.setProperty('--scale', `${p.scale}`)
//         particle.style.setProperty('--color', `var(--color-${p.color}, white)`)
//         particle.style.setProperty('--rotate', `${p.rotate}deg`)

//         point.classList.add('point')
//         particle.appendChild(point)
//         el.appendChild(particle)

//         requestAnimationFrame(() => el.classList.add('active'))

//         setTimeout(() => {
//           if (el.contains(particle)) el.removeChild(particle)
//         }, t)
//       }, 30)
//     }
//   }

//   const updateEffectPosition = (el: HTMLElement) => {
//     if (!containerRef.current || !filterRef.current || !textRef.current) return
//     const c = containerRef.current.getBoundingClientRect()
//     const r = el.getBoundingClientRect()
//     const styles = {
//       left: `${r.x - c.x}px`,
//       top: `${r.y - c.y}px`,
//       width: `${r.width}px`,
//       height: `${r.height}px`,
//     }
//     Object.assign(filterRef.current.style, styles)
//     Object.assign(textRef.current.style, styles)
//     textRef.current.innerText = el.innerText
//   }

//   const activate = (li: HTMLLIElement, index: number) => {
//     const same = activeIndex === index
//     if (!same) setActiveIndex(index)
//     updateEffectPosition(li)

//     if (filterRef.current) {
//       Array.from(filterRef.current.querySelectorAll('.particle')).forEach((p) =>
//         p.remove(),
//       )
//       makeParticles(filterRef.current)
//     }

//     if (textRef.current) {
//       textRef.current.classList.remove('active')
//       void textRef.current.offsetWidth
//       textRef.current.classList.add('active')
//     }
//   }

//   const onClick = (e: React.MouseEvent<HTMLLIElement>, idx: number) =>
//     activate(e.currentTarget, idx)

//   const onKeyDown = (e: React.KeyboardEvent<HTMLLIElement>, idx: number) => {
//     if (e.key === 'Enter' || e.key === ' ') {
//       e.preventDefault()
//       activate(e.currentTarget, idx)
//     }
//   }

//   // giữ hiệu ứng khi resize
//   useEffect(() => {
//     if (!navRef.current || !containerRef.current) return
//     const li = navRef.current.querySelectorAll('li')[activeIndex] as
//       | HTMLLIElement
//       | undefined
//     if (li) {
//       updateEffectPosition(li)
//       textRef.current?.classList.add('active')
//     }
//     const ro = new ResizeObserver(() => {
//       const cur = navRef.current?.querySelectorAll('li')[activeIndex] as
//         | HTMLLIElement
//         | undefined
//       if (cur) updateEffectPosition(cur)
//     })
//     ro.observe(containerRef.current)
//     return () => ro.disconnect()
//   }, [activeIndex])

//   // sync theo URL
//   useEffect(() => {
//     if (!navRef.current) return
//     const idx = items.findIndex((i) => clean(i.href) === clean(pathname))
//     setActiveIndex(idx >= 0 ? idx : 0) // fallback về Home nếu không tìm thấy
//   }, [pathname, items])

//   return (
//     <div className="gooey-nav-container" ref={containerRef}>
//       <nav>
//         <ul ref={navRef}>
//           {items.map((item, index) => (
//             <li
//               key={item.href}
//               className={activeIndex === index ? 'active' : ''}
//               tabIndex={0}
//               role="link"
//               onClick={(e: any) => onClick(e, index)}
//               onKeyDown={(e: any) => onKeyDown(e, index)}
//             >
//               <Link href={item.href}>{item.label}</Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//       <span className="effect filter" ref={filterRef} />
//       <span className="effect text" ref={textRef} />
//     </div>
//   )
// }

// export default GooeyNav
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type React from 'react'
import {
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import './GooeyNav.css'

interface GooeyNavItem {
  label: string
  href: string
}

export interface GooeyNavProps {
  items: GooeyNavItem[]
  animationTime?: number
  particleCount?: number
  particleDistances?: [number, number]
  particleR?: number
  timeVariance?: number
  colors?: number[]
}

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLUListElement>(null)
  const filterRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  const pathname = usePathname()

  // clean URL để so sánh
  const clean = useCallback((url: string) => {
    if (!url) return '/'
    return url.replace(/\/+$/, '').split('?')[0] || '/'
  }, [])

  // xác định active ban đầu
  const initialIndex = useMemo(() => {
    const idx = items.findIndex((i) => clean(i.href) === clean(pathname))
    return idx >= 0 ? idx : 0
  }, [pathname, items, clean])

  const [activeIndex, setActiveIndex] = useState<number>(initialIndex)

  const noise = (n = 1) => n / 2 - Math.random() * n

  const getXY = (
    distance: number,
    i: number,
    total: number,
  ): [number, number] => {
    const angle = ((360 + noise(8)) / total) * i * (Math.PI / 180)
    return [distance * Math.cos(angle), distance * Math.sin(angle)]
  }

  const createParticle = (
    i: number,
    t: number,
    d: [number, number],
    r: number,
  ) => {
    const rotate = noise(r / 10)
    return {
      start: getXY(d[0], particleCount - i, particleCount),
      end: getXY(d[1] + noise(7), particleCount - i, particleCount),
      time: t,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10,
    }
  }

  const makeParticles = (el: HTMLElement) => {
    const d: [number, number] = particleDistances
    const r = particleR
    const bubbleTime = animationTime * 2 + timeVariance
    el.style.setProperty('--time', `${bubbleTime}ms`)

    for (let i = 0; i < particleCount; i++) {
      const t = animationTime * 2 + noise(timeVariance * 2)
      const p = createParticle(i, t, d, r)
      el.classList.remove('active')

      setTimeout(() => {
        const particle = document.createElement('span')
        const point = document.createElement('span')
        particle.classList.add('particle')
        particle.style.setProperty('--start-x', `${p.start[0]}px`)
        particle.style.setProperty('--start-y', `${p.start[1]}px`)
        particle.style.setProperty('--end-x', `${p.end[0]}px`)
        particle.style.setProperty('--end-y', `${p.end[1]}px`)
        particle.style.setProperty('--time', `${p.time}ms`)
        particle.style.setProperty('--scale', `${p.scale}`)
        particle.style.setProperty('--color', `var(--color-${p.color}, white)`)
        particle.style.setProperty('--rotate', `${p.rotate}deg`)

        point.classList.add('point')
        particle.appendChild(point)
        el.appendChild(particle)

        requestAnimationFrame(() => el.classList.add('active'))

        setTimeout(() => {
          if (el.contains(particle)) el.removeChild(particle)
        }, t)
      }, 30)
    }
  }

  // update overlay vị trí highlight
  const updateEffectPosition = useCallback((el: HTMLElement) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return
    const c = containerRef.current.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    const styles = {
      left: `${r.x - c.x}px`,
      top: `${r.y - c.y}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
    }
    Object.assign(filterRef.current.style, styles)
    Object.assign(textRef.current.style, styles)
    textRef.current.innerText = el.innerText
  }, [])

  const activate = (li: HTMLLIElement, index: number) => {
    const same = activeIndex === index
    if (!same) setActiveIndex(index)
    updateEffectPosition(li)

    if (filterRef.current) {
      for (const p of Array.from(
        filterRef.current.querySelectorAll('.particle'),
      )) {
        p.remove()
      }
      makeParticles(filterRef.current)
    }

    if (textRef.current) {
      textRef.current.classList.remove('active')
      void textRef.current.offsetWidth
      textRef.current.classList.add('active')
    }
  }

  const onClick = (e: MouseEvent<HTMLLIElement>, idx: number) => {
    activate(e.currentTarget, idx)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLLIElement>, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activate(e.currentTarget, idx)
    }
  }

  // giữ highlight khi resize
  useEffect(() => {
    if (!navRef.current || !containerRef.current) return
    const li = navRef.current.querySelectorAll('li')[activeIndex] as
      | HTMLLIElement
      | undefined
    if (li) {
      updateEffectPosition(li)
      textRef.current?.classList.add('active')
    }
    const ro = new ResizeObserver(() => {
      const cur = navRef.current?.querySelectorAll('li')[activeIndex] as
        | HTMLLIElement
        | undefined
      if (cur) updateEffectPosition(cur)
    })
    ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [activeIndex, updateEffectPosition])

  // sync khi pathname đổi
  useEffect(() => {
    const idx = items.findIndex((i) => clean(i.href) === clean(pathname))
    setActiveIndex(idx >= 0 ? idx : 0)
  }, [pathname, items, clean])

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.href}
              className={activeIndex === index ? 'active' : ''}
              onClick={(e) => onClick(e, index)}
              onKeyDown={(e) => onKeyDown(e, index)}
            >
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="effect filter" ref={filterRef} />
      <span className="effect text" ref={textRef} />
    </div>
  )
}

export default GooeyNav
