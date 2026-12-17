
import { useState } from "react"
import React from 'react'
import { animate } from "motion"
import { motion, useMotionValue, useTransform, useMotionValueEvent, LazyMotion, pinchFeatures } from "motion/react"
const PinchRotate = () => {
  const rotate = useMotionValue(0)
  const scale = useMotionValue(1)


  const pixelsPerDegree = 3


  const ticksX = useTransform(
    () => `calc(50% - 0.75px + ${-rotate.get() * pixelsPerDegree}px)`
  )
  const normalise = (value) =>
    ((Math.round(value) % 360) + 360) % 360

  const [degrees, setDegrees] = useState(0)

  useMotionValueEvent(rotate, "change", (latest) => {
    setDegrees(normalise(latest))
  })

  const Dropdown = (event) => {
    const dial_element = event.currentTarget
    const startX = event.clientX;
    const startroute = rotate.get()


    dial_element.setPointerCapture(event.pointerId)

    const move = (moveEvent) => {

      const currentX = moveEvent.clientX

      const current_movement = currentX - startX;
      rotate.set(startroute - current_movement / pixelsPerDegree)

      animate(scale, 1.1, {
        duration: 0.2,
      })
    }
    dial_element.addEventListener("pointermove", move)
    const Handlepointer_up = () => {
      dial_element.removeEventListener('pointermove', move)
      animate(scale, 1, {
        duration: 0.2,
      })
      const targetAngle = Math.round(rotate.get() / 90) * 90
      animate(rotate, targetAngle, {
        type: "spring",
        stiffness: 400,
        damping: 30
      })
    }
    dial_element.removeEventListener('pointerup', Handlepointer_up)
    console.log('Events removed successfully')

    dial_element.addEventListener("pointermove", move)
    dial_element.addEventListener('pointerup', Handlepointer_up)

  }




  // event kia hota ha?  event aik object ha jo user ka wo data store krta ha jo user browser ka oper kr rhqa hota ha jasa e.g: button ko click krna ya draging krna ya jasa ab hmm jo animation create kr rha hain is ma jo user action kra ga dial ko aga picha krna ya sbbb event ma store hota ha



  return (
    <LazyMotion features={pinchFeatures}>
    <div className="min-h-screen bg-[#101210] flex justify-center items-center p-6">


      <div className="w-[min(340px,calc(100vh-220px))] p-2 rounded-3xl bg-[#292c29] border border-[#414541] shadow-xl select-none">

        <div className="aspect-square rounded-2xl bg-[radial-gradient(circle,#383d39_1px,transparent_1.5px)] bg-[length:12px_12px] bg-[#1c1f1c] flex justify-center items-center overflow-hidden touch-none">
          <motion.img
            src="/Headphone.jpg"
            alt="Purple headphones"
            style={{
              rotate,
              scale
            }}
            pinch={{
              rotate: { snap: 90 },
              scale: false,
              pan: false
            }}
            className="w-[72%] aspect-square object-cover rounded-xl block"
          />

        </div>

        <div className="flex flex-col items-center gap-2.5 px-2 pt-3.5 pb-2">

          <span className="text-[22px] font-semibold text-[#f0f0ed] tabular-nums">
            {degrees}°
          </span>

          <motion.div
            className="relative w-full h-7 cursor-ew-resize overflow-hidden touch-none [mask-image:linear-gradient(to_right,transparent,#000_25%,#000_75%,transparent)]"
            onPointerDown={(event) => {
              Dropdown(event)
            }}>

            <motion.div
              className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0ed_1.5px,transparent_1.5px),linear-gradient(to_right,#747974_1px,transparent_1px)] [background-size:135px_18px,15px_12px] [background-repeat:repeat-x] [background-position:50%_center]"
              style={{ backgroundPositionX: ticksX }}
            />

            <div className="absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full bg-[#7de2a1]"
            />

          </motion.div>
          <span className="text-xs text-[#a6aca6] text-center">
            Twist with two fingers, or drag the dial
          </span>

        </div>

      </div>

    </div>
    </LazyMotion>
  )
}

export default PinchRotate
