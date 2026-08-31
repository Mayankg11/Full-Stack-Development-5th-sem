const h1 = React.createElement("h1", {}, "Welcome to FSD CLASS DAY7!!");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(h1);

// react elements always take 3 parameters
// 1. what you want to create (h1, div, span etc)
// 2. properties of elements (id, className etc)
// 3. content of element


const div = React.createElement("div", {}, [
    React.createElement("div", { className: "div-1" }, [
        React.createElement("span", {}, "1"),
        React.createElement("span", {}, "2")
    ]),

    React.createElement("div", { className: "div-2" }, [
        React.createElement("span", {}, "1"),
        React.createElement("span", {}, "2")
    ])
]);
    root.render(div);

const div = <> <div></div>
</>




//  const div = document.getElementById("root");

//  const h1 = document.createElement("h1");
//  h1.innerText ="Welcome to FSD class";

//  div.appendChild(h1);