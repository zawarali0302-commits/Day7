import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const user1 = {
    name: "Ahmad",
    title: "ux designer",
    image: "https://placehold.co/400",
  }

  const user2 = {
    name: "Ali",
    //title : "ux designer",
    image: "https://placehold.co/400",
  }

  const user3 = {
    name: "Ahmad",
    title: "",
    image: "https://placehold.co/400",
  }

  return (
    <>
      <div className='flex flex-col md:flex-row' >
        <Card user={user2} description="Heading 1" />
        <Card user={user3} />
        <Card user={user1} description="" />
      </div>
    </>
  )
}

export default App
