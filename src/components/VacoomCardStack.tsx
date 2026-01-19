import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const cards = [
  {
    id: 'spark',
    title: 'Vacoom Spark Lab',
    src: '/vacoomSparkLab.png',
  },
  {
    id: 'oitech',
    title: 'Vacoom Oitech',
    src: '/vacoomOitech.png',
  },
  {
    id: 'globerce',
    title: 'Vacoom Globerce',
    src: '/vacoomGloberce.png',
  },
]

const baseX = 30
const baseY = 10
const baseRotate = 20

export default function VacoomCardStack() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  const isModalOpen = activeIndex !== null

  return (
    <div className="relative flex items-center justify-center">
      {cards.map((card, index) => {
        const isHovered = hoveredIndex === index
        const isShifted = hoveredIndex !== null && !isHovered
        const offsetX = index * baseX
        const offsetY = index * baseY
        const rotateZ = (index*10) - baseRotate

        return (
          <motion.button
            key={card.id}
            type="button"
            layoutId={`card-${card.id}`}
            className={[
              'absolute sm:h-[200px] sm:x-[150px] h-[420px] w-[300px] overflow-hidden rounded-3xl ',
              'cursor-pointer outline-none',
              isModalOpen ? 'pointer-events-none' : 'pointer-events-auto',
            ].join(' ')}
            style={{  }}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            onClick={() => setActiveIndex(index)}
            animate={{
              x: offsetX,
              y: offsetY + (isShifted ? 120 : 0),
              rotateZ,
              scale: isHovered ? 1.03 : isShifted ? 0.7 : 1,
              
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <img
              src={card.src}
              alt={card.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.button>
        )
      })}

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            className="fixed min-h-screen min-w-screen z-50 flex items-center justify-center bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              layoutId={`card-${cards[activeIndex].id}`}
              className="relative h-[520px] w-[380px] overflow-hidden rounded-[32px] border border-white/30 bg-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-md"
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={cards[activeIndex].src}
                alt={cards[activeIndex].title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-lg font-semibold">{cards[activeIndex].title}</p>
                <p className="text-sm text-white/80">Click outside or press Esc to close</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

