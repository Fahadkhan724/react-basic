import React, { useState } from 'react'
// import PracticeMap from './PracticeMap'
import Navbar from './Navbar'
// import ChildrenProp from './ChildrenProp'
// import MapUsers from './MapUsers'


function App() {
 
  const users = [
    {id:1, taskCompleted: "yes",game : "Gta v"},
    {id:2, taskCompleted: "no",game : "Resident Evil"},
    {id:3, taskCompleted: "yes",game : "Gta vice city"},

  ]
  
  const [count,setCount] = useState(0)
  const increaseCount = () => {
    setCount(count => count + 1)
  }
   const decreaseCount = () => {
    setCount(count => count - 1)
  }

   const resetCount = () => {
    setCount(0 )
  }
  return (
    <>
    {/* <div>
      <h4>{count} </h4>
        <button onClick={increaseCount}>Inceasee Count </button>
        <button onClick={decreaseCount}>Decrease Count </button>
        <button onClick={resetCount}>Reset Count </button>
    </div>
    <PracticeMap name="fahad" price="40" />
    <ChildrenProp firstName="fahad khan" designation="pakistan" carrier="developer" >
      <h2>Hello Guys i am learning react i am doing good</h2>
        <h2>i am also learning backend</h2>
    </ChildrenProp> */}
    {/* {
      users.map((user) => {
        return <MapUsers key={user.id} {...user} />
      })
    } */}
    <Navbar/>
    </>
  )
}

export default App