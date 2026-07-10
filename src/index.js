import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"

const pizzaData = [{
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
}, {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: true,
}, {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
}, {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
}, {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: false,
}, {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
}];

function App() {
    return (<div className={"container"}>
        <Header/>
        <Menu/>
        <Footer/>
    </div>);
}

function Header() {
    const style = {};
    return (<header className={"header"}>
        <h1 style={style}>Fast React Pizza Co.</h1>
    </header>);
}

function Menu() {
    const pizzaLength = pizzaData.length;
    return <main className={"menu"}>
        <h2>Our menus</h2>

        {pizzaLength > 0 ? (
            <ul className={"pizzas"}>
                {pizzaData.map(pizza => {
                    return <Pizza
                        key={pizza.name}
                        name={pizza.name}
                        ingredient={pizza.ingredients}
                        photoName={pizza.photoName}
                        price={pizza.price}
                        soldOut={pizza.soldOut}
                    />;
                })}
            </ul>
        ) : (
            <p>We're still working on our menu, please come back later.</p>
        )}


        {/*<Pizza name={"Pizza Prosciutto"} ingredient={"Tomato, mozarella, ham, aragula, and burrata cheese"}*/}
        {/*       photoName={"pizzas/prosciutto.jpg"} price={10}/>*/}

        {/*<Pizza name={"Pizza Funghi"} ingredient={"Tomato, mushrooms, and onion"} photoName={"pizzas/funghi.jpg"}*/}
        {/*       price={10}/>*/}
    </main>;
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 6;
    const closeHour = 22;
    let storeServiceMessage = "Sorry, We're closed!";
    const isOpen = (hour >= openHour && hour <= closeHour);

    return (isOpen ? <OpenStore closeHour={closeHour} /> : <ClosedStore openHour={openHour} closeHour={closeHour} />);
}

function OpenStore(props) {
    return (
        <div className={"order"}>
            <p>We're open until {props.closeHour}:00. Come to visit us or order online</p>
            <button className={"btn"}>Order Now</button>
        </div>
    );
}

function ClosedStore(props) {
    return (
        <p>We're happy to welcome you between {props.openHour}:00 to {props.closeHour}:00.</p>
    );
}

function Pizza(props) {
    if (props.soldOut) return null;
    return (
        <li className={"pizza"}>
            <img src={props.photoName} alt={props.name}/>
            <div>
                <h3>{props.name}</h3>
                <p>{props.ingredient}</p>
                <span>{props.price}</span>
                {props.soldOut === true ? (
                    <p className={""}>Sold Out</p>
                ) : (
                    <p>Sold</p>
                )}
            </div>
        </li>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
