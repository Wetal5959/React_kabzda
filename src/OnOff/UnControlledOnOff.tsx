import {useState} from "react";


type PropsType = {
     onChange: (on: boolean) => void,
}



function OnOff(props: PropsType) {

    console.log('OnOff rendering');
   let [on, setOn] = useState(false);

    const onStyle = {
        width: "30px",
        height: "20px",
        border: "1px solid black",
        display: "inline-block",
        padding: "2px",
        backgroundColor: on ? "green" : "white",
    };
    const offStyle = {
        width: "30px",
        height: "20px",
        border: "1px solid black",
        display: "inline-block",
        margin: "2px",
        padding: "2px",
        backgroundColor: on ? "white" : "red",
    };
    const indicatotStyle = {
        width: "10px",
        height: "10px",
        borderRadius: "5px",
        border: "1px solid black",
        display: "inline-block",
        marginLeft: "5px",
       backgroundColor: on ? "green" : "red",
    };


const OnClicked = () => {
    setOn(true)
    props.onChange(true)
}
const OffClicked = () => {
    setOn(false)
    props.onChange(false)
}

    return <div>
        <div style={onStyle}  onClick={OnClicked}>On</div>

        <div style={offStyle}
             onClick={OffClicked }>Off</div>
        <div style={indicatotStyle}></div>
    </div>


}




export default OnOff;