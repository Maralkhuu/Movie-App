import React from 'react'
import { ScreenSeats } from '../seats/ScreenSeats'

export const Seats = () => {
  return (
    <div className='mt-12 grid grid-cols-1 gap-8 lg:flex'>
        <div className='mb-6 flex items-center gap-3'>
            <ScreenSeats/>
        </div>
        <div className='flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center'></div>
    </div>
  )
}
