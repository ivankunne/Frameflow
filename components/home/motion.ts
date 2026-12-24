import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
/** Phones and tablets: scrolling runs ahead of scripts there, so nothing may depend on being in step with it */
export const TOUCH = '(max-width: 767px), (pointer: coarse)'
export { gsap, ScrollTrigger, useGSAP }
