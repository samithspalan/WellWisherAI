import React from 'react'

function GridItem({ title, children }) {
  return (
    <div className="bg-card/50 border border-border/50 rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  )
}

export default GridItem
