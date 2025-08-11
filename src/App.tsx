

import './App.css'
import {Rating, type RatingValueType} from "./components/Rating/Rating.tsx";
import {useState} from "react";
import {UncontrolledRating} from "./components/Rating/UncontrolledRating.tsx";
import {Accordion} from "./components/Accordion/Accordion.tsx";
import {UncontrolledAccordion} from "./components/Accordion/UnControlledAccordion.tsx";
import OnOff from "./OnOff/OnOff.tsx";
import UnControlledOnOff from "./OnOff/UnControlledOnOff.tsx";




function App() {
    console.log('App rendering');
    let [ratingValue, setRatingValue] = useState<RatingValueType>(1);
    let [accordionCollapsed, setAccordionCollapsed] = useState(false);
    let [switchOn, setSwitchOn] = useState(false);
    return (

        <div className={"App"}>

            {/*<OnOff on={switchOn} onChange={setSwitchOn}/>*/}

            <UnControlledOnOff onChange={setSwitchOn}/> {switchOn.toString()}





            {/*<Rating value={ratingValue}*/}
            {/*        onClick={setRatingValue} />*/}

            {/*<Accordion titleValue={"Меню"}*/}
            {/*           collapsed={accordionCollapsed}*/}
            {/*           onChange={() => {setAccordionCollapsed(!accordionCollapsed)}} />*/}


            {/*<UncontrolledAccordion titleValue={"Menu"}/>*/}
            {/*<OnOff/>*/}

            {/*<UncontrolledRating/>*/}


            {/*<OnOff on={true}/>*/}

            {/*/!*<Comp/>*!/*/}
            {/*<PageTitle title={"This APP component" }/>*/}
            {/*<PageTitle title={"My frends!" }/>*/}
            {/*Article*/}
            {/*<Rating value={3}/>*/}


            {/*<Rating value={0}/>*/}
            {/*<Rating value={1}/>*/}
            {/*<Rating value={2}/>*/}

            {/*<Rating value={4}/>*/}
            {/*<Rating value={5}/>*/}

        </div>
    )
}

// type PageTitlePropsType = {
//     title: string,
// }
//
// function PageTitle(props:PageTitlePropsType ) {
//     console.log('PageTitle rendering');
//     return <h1>{props.title}</h1>
// }

// function AppTitle() {
//     console.log('App rendering');
//     return <>This app component rendered!</>
// }


export default App;