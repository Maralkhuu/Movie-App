import { Button } from "@base-ui/react"

export const MovieCard = () => {
  return (
    <div className='mx-auto px-20'>
        <div className='w-full h-124 bg-amber-500 rounded-2xl'>
            <Button
            type="button"
            className={}>Get tickets</Button>

            <Button>Browse lineup</Button>
        </div>
    </div>
  )
}
