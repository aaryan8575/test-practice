import React from 'react'

type Props = {
  params: Promise<{
    handle: string
  }>
  searchParams: Promise<{
    sortBy?: string
    page?: number
  }>
}

const page = async ({params,searchParams}: Props) => {
      const { handle } = await params

      const { sortBy } = await searchParams
   
  return (
    <div>{handle}</div>
  )
}

export default page