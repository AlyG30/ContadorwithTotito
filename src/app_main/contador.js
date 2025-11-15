import React from "react";
const { useState } = React;
import "./contador.css";

function Counter(props) {
  const { onBack } = props || {};
  const [count, setCount] = useState(0);

  return React.createElement(
    'div',
    { className: 'counter' },
    React.createElement(
      'div',
      { style: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement('h2', { style: { margin: 0 } }, 'Contador'),
      React.createElement('button', { onClick: onBack }, 'Menú principal')
    ),
    React.createElement('p', null, 'Valor actual: ' + count),
    React.createElement(
      'div',
      { className: 'controls' },
      React.createElement('button', { onClick: () => setCount(count + 1) }, 'Incrementar'),
      React.createElement('button', { onClick: () => setCount(count - 1) }, 'Decrementar'),
      React.createElement('button', { onClick: () => setCount(0) }, 'Resetear')
    )
  );
}

export default Counter;
