import React from 'react'
function Navbar() {
  return (
    <>
    <nav className='nav'>
        <div className='logo'>
            <h1 className=' '>Lo <span>Go</span></h1>
        </div>
            <div className='middle-nav'>
                <h3>Home</h3>
                <h3>Blog</h3>
                <h3>About</h3>
                <h3>Price</h3>
            </div>
            <div className='right-nav'>
                <button className='btn1'>Login</button>
                <button className='btn2'>Sign up</button>
            </div>
    </nav>
    </>
  )
}

export default Navbar