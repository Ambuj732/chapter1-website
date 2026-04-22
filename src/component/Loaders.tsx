"use client"
import React from 'react'
import Load from "@/Image/478.gif";
import Image from 'next/image';

const Loaders = () => {
  return (
    <div>
        <div
      className="flex flex-col justify-center items-center h-full w-full"
    >
      <Image src={Load} className="size-[100px]" alt="loading" />
    </div>
    </div>
  )
}

export default Loaders
