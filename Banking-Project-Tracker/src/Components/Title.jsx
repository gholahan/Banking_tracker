import React from 'react'

const Title = ({ title, classes }) => {
  return (
    <h1 className={`${classes} text-black text-center text-2xl font-semibold pb-8`}>
        {title}
    </h1>
  )
}

export default Title