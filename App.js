import React from "react";
import ReactDOM from "react-dom/client";


//                     Basic Introduction
/* const parent=React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child"},[
        React.createElement("h1",{},"I'm an h1 tag"),
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{},"I'm an h1 tag"),
    ]),
]);

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); */




//                      Lecture 3
//  JSX-JSX looks like HTML, but it’s actually JavaScript under the hood.
//  JSX is like HTML but it is not Same as html in js
 
const jsxHeading=(              
    <h1 className="head">
        Namaste React using JSX 🚀
    </h1>
);

const Title = () => (
    <div>
        <h1>This shows the title of the page i.e. React</h1>
    </div>
);

const HeadingComponent = () => (
    <div>
        <h1>Hello everyone----*This is the heading*</h1>
        <h2>Your sum is: {200 + 300}</h2>
        <Title />
        <h2>This is the End!</h2>
    </div>
);

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <div>
        {jsxHeading}                
        <HeadingComponent/>         
    </div>
);



