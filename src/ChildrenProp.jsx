import React from 'react'

function ChildrenProp({children,firstName,designation,carrier}) {
  return (
    <>
      {children}
        <h2>{firstName}</h2>
        <h2>{designation}</h2>
        <h2>{carrier}</h2>
    </>
  )
}

export default ChildrenProp