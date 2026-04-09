import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader({ setLoading }) {
  const containerRef = useRef()
  const textRef = useRef()
  const progressRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          y: '-100%',
          duration: 1,
          ease: 'power4.inOut',
          onComplete: () => setLoading(false)
        })
      }
    })

    tl.fromTo(textRef.current, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    .to(progressRef.current, {
      width: '100%',
      duration: 2.5,
      ease: 'power2.inOut'
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: 'power3.in'
    })
  }, [setLoading])

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark"
    >
      <div className="relative overflow-hidden mb-8">
        <h1 
          ref={textRef}
          className="font-heading text-4xl md:text-6xl text-primary tracking-widest text-luxury"
        >
          A & S
        </h1>
      </div>
      
      <div className="w-48 h-[2px] bg-white/10 relative overflow-hidden">
        <div 
          ref={progressRef}
          className="absolute top-0 left-0 h-full w-0 bg-primary"
        />
      </div>
      
      <p className="mt-4 text-xs tracking-[0.3em] font-body text-primary/50 uppercase">
        Memuat Undangan Eksklusif
      </p>
    </div>
  )
}
