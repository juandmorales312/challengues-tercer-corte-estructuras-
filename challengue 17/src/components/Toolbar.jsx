
import React from 'react'
import s from '../App.module.scss'

export default function Toolbar({ onCenter, onFit, onZoomIn, onZoomOut }) {
  return (
    <div className={s.toolbar}>
      <button className={s.btn} onClick={onCenter}>Centrar</button>
      <button className={s.btn} onClick={onFit}>Ajustar</button>
      <button className={s.btn} onClick={onZoomIn}>+</button>
      <button className={s.btn} onClick={onZoomOut}>-</button>
    </div>
  )
}
