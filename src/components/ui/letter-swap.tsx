'use client'

import { useEffect, useState } from "react"
import {
  AnimationOptions,
  motion,
  stagger,
  useAnimate,
  useInView,
} from "framer-motion"
import { debounce } from "lodash"
import { cn } from "./utils"

interface TextProps {
  label: string
  reverse?: boolean
  transition?: AnimationOptions
  staggerDuration?: number
  staggerFrom?: "first" | "last" | "center" | number
  className?: string
  onClick?: () => void
  triggerOnView?: boolean
  viewportMargin?: string
  triggerOnce?: boolean
}

export function LetterSwapForward({
  label,
  reverse = true,
  transition = {
    type: "spring",
    duration: 0.7,
  } as AnimationOptions,
  staggerDuration = 0.03,
  staggerFrom = "first",
  className,
  onClick,
  triggerOnView = true,
  viewportMargin = "0px 0px -33% 0px",
  triggerOnce = true,
  ...props
}: TextProps) {
  const [scope, animate] = useAnimate()
  const [blocked, setBlocked] = useState(false)
  const inView = useInView(scope, { once: triggerOnce, margin: viewportMargin as any })

  const hoverStart = () => {
    if (blocked) return
    setBlocked(true)

    const letters = scope.current.querySelectorAll(".letter")
    const secondaryLetters = scope.current.querySelectorAll(".letter-secondary")
    const getDelay = stagger(staggerDuration, { from: staggerFrom })

    letters.forEach((el: HTMLElement, i: number) => {
      animate(
        el,
        { y: reverse ? "100%" : "-100%" },
        { ...transition, delay: getDelay(i, letters.length) }
      ).then(() => {
        animate(el, { y: 0 }, { duration: 0 })
      })
    })

    secondaryLetters.forEach((el: HTMLElement, i: number) => {
      animate(
        el,
        { top: "0%" },
        { ...transition, delay: getDelay(i, secondaryLetters.length) }
      ).then(() => {
        animate(
          el,
          { top: reverse ? "-100%" : "100%" },
          { duration: 0 }
        ).then(() => {
          if (i === secondaryLetters.length - 1) {
            setBlocked(false)
          }
        })
      })
    })
  }

  useEffect(() => {
    if (inView && triggerOnView) {
      hoverStart()
    }
  }, [inView, triggerOnView])

  return (
    <span
      className={cn("flex justify-center items-center relative", className)}
      onMouseEnter={hoverStart}
      onClick={onClick}
      ref={scope}
      {...props}
    >
      <span className="sr-only">{label}</span>

      {label.split("").map((letter: string, i: number) => {
        return (
          <span className="whitespace-pre relative flex overflow-hidden" key={i}>
            <motion.span className={`relative letter py-2`} style={{ top: 0 }}>
              {letter}
            </motion.span>
            <motion.span
              className="absolute letter-secondary w-full text-center py-2"
              aria-hidden={true}
              style={{ top: reverse ? "-100%" : "100%" }}
            >
              {letter}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}

export function LetterSwapPingPong({
  label,
  reverse = true,
  transition = {
    type: "spring",
    duration: 0.7,
  } as AnimationOptions,
  staggerDuration = 0.03,
  staggerFrom = "first",
  className,
  onClick,
  ...props
}: TextProps) {
  const [scope, animate] = useAnimate()
  const [isHovered, setIsHovered] = useState(false)

  const mergeTransition = (baseTransition: AnimationOptions) => ({
    ...baseTransition,
    delay: stagger(staggerDuration, {
      from: staggerFrom,
    }),
  })

  const hoverStart = debounce(
    () => {
      if (isHovered) return
      setIsHovered(true)

      animate(
        ".letter",
        { y: reverse ? "100%" : "-100%" },
        mergeTransition(transition)
      )

      animate(
        ".letter-secondary",
        {
          top: "0%",
        },
        mergeTransition(transition)
      )
    },
    100,
    { leading: true, trailing: true }
  )

  const hoverEnd = debounce(
    () => {
      setIsHovered(false)

      animate(
        ".letter",
        {
          y: 0,
        },
        mergeTransition(transition)
      )

      animate(
        ".letter-secondary",
        {
          top: reverse ? "-100%" : "100%",
        },
        mergeTransition(transition)
      )
    },
    100,
    { leading: true, trailing: true }
  )

  return (
    <motion.span
      className={cn("flex justify-center items-center relative", className)}
      onHoverStart={hoverStart}
      onHoverEnd={hoverEnd}
      onClick={onClick}
      ref={scope}
      {...props}
    >
      <span className="sr-only">{label}</span>

      {label.split("").map((letter: string, i: number) => {
        return (
          <span className="whitespace-pre relative flex overflow-hidden" key={i}>
            <motion.span className={`relative letter py-2`} style={{ top: 0 }}>
              {letter}
            </motion.span>
            <motion.span
              className="absolute letter-secondary w-full text-center py-2"
              aria-hidden={true}
              style={{ top: reverse ? "-100%" : "100%" }}
            >
              {letter}
            </motion.span>
          </span>
        )
      })}
    </motion.span>
  )
}
