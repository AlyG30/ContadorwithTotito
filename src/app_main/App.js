import React, { useState } from "react";
import Contador from "./contador.js";
import Totito from "./totito.js";

function App() {
  const [view, setView] = useState("menu");

  function renderMenu() {
    return React.createElement(
      "div",
      { className: "menu" },
      React.createElement("h2", null, "Menú principal"),
      React.createElement(
        "div",
        { className: "actions" },
        React.createElement("button", { className: "btn-accent", onClick: () => setView("contador") }, "Contador"),
        React.createElement("button", { className: "btn-ghost", onClick: () => setView("totito") }, "Totito")
      )
    );
  }

  return React.createElement(
    "div",
    { className: "app-root" },
    React.createElement(
      "div",
      { className: "app-card" },
      React.createElement("header", null, React.createElement("h1", null, "Totito y Contador")),
      React.createElement("main", { style: { marginTop: "1rem" } },
        view === "menu" ? renderMenu() : view === "contador" ? React.createElement(Contador, { onBack: () => setView("menu") }) : React.createElement(Totito, { onBack: () => setView("menu") })
      )
    )
  );
}

export default App;
