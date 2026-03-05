import React from 'react'

function MapUsers({id,taskCompleted,game}) {
  return (
    <>
     <div >
      <h2> id is {id} </h2>
      <h2> task is  {taskCompleted} </h2>
      <h2> game name is {game} </h2>

      </div>  
    </>
  )
}

export default MapUsers