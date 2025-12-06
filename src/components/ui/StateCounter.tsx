import { useState } from "react"
import { Button } from "react-bootstrap"

function StateCounter() {
    const [Counter,setCounter] = useState(0)

    const handleIncrement = () => {
        setCounter(Counter + 1)
    }

    const handleDecrement = () => {
        setCounter(Counter - 1)
    }

    return <div>
        <h1>Counter : {Counter}</h1>
        <Button variant="success" onClick={handleIncrement}>Increment</Button>
        <Button variant="error" onClick={handleDecrement}>Decrement</Button>
    </div>
}

export default StateCounter