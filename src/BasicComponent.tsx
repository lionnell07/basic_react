import { Button } from "react-bootstrap"
import MyButton from "./components/ui/Button"
import StateCounter from "./components/ui/StateCounter"

// parent component 
function BasicComponent(){
    return <>
        <MyButton>p</MyButton>{/* child component */}
        <MyButton>p</MyButton>
        <MyButton>p</MyButton>
        <MyButton>p</MyButton>
        <MyButton>p</MyButton>
        <MyButton>pink</MyButton>

        <Button variant="warning">Test komponen lagi</Button>

        <StateCounter/>
    </>
}
export default BasicComponent   
// p