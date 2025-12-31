import './App.css'
import { useState } from 'react';
import Wheel from './Wheel/Wheel.tsx'
import Table from './Wheel/Table.tsx'

export default function App() {
  const [rotation, setRotation] = useState<number>(0); 

  const rotateRight = () : void =>  {
    setRotation(degree => degree + 10);
  }
    
    return (
        <div className='app'>
            <Wheel rotation={rotation} onRotationChange={setRotation} />
            <Table rotation={rotation} onRotationChange={setRotation}/>
        </div>
    )
}