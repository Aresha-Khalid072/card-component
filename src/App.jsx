import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6 py-10">
      <Card scenary='Mountains' button='Explore ->' img='https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80' />
      <Card  scenary='Nature' button='View More ->' img='https://images.unsplash.com/photo-1751225750479-43ad27b94fa0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmF0dXJlfGVufDB8fDB8fHww'/>
      <Card  scenary='Nature' button='View More ->' img='https://plus.unsplash.com/premium_photo-1673697239981-389164b7b87f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bmF0dXJlfGVufDB8fDB8fHww'/>

    </div>



  )
}

export default App