import React from 'react'
import { projectExperience, WhatDoIHelp } from '../../utils/data'
import css from './Experties.module.scss'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer, textVariant } from '../../utils/motion.js'

const Experties = () => {
  return (
    <section className={css.wrapper}>
      <a className="anchor" id="experties"></a>
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`paddings yPaddings innerWidth flexCenter ${css.container}`}
      >
        {/* Left side — service cards */}
        <div className={css.leftSide}>
          {projectExperience.map((exp, i) => (
            <motion.div
              variants={fadeIn("right", "tween", (i + 1) * 0.2, 1)}
              className={css.exp}
              key={i}
            >
              <div style={{ background: exp.bg }} className="flexCenter">
                <exp.icon size={24} color="white" />
              </div>
              <div>
                <span>{exp.name}</span>
                <span className="secondaryText">{exp.projects}+ Projects</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right side — text */}
        <motion.div variants={textVariant(0.5)} className={css.rightSide}>
          <span className={css.tag}>What I do</span>
          <span className="primaryText">What do I help?</span>
          {WhatDoIHelp.map((paragraph, i) => (
            <span className="secondaryText" key={i}>
              {paragraph}
            </span>
          ))}

          <div className={`flexCenter ${css.stats}`}>
            <div className={`flexCenter ${css.stat}`}>
              <span className="primaryText">10+</span>
              <span className="secondaryText">Projects Completed</span>
            </div>
            <div className={`flexCenter ${css.stat}`}>
              <span className="primaryText">5+</span>
              <span className="secondaryText">Happy Clients</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Experties