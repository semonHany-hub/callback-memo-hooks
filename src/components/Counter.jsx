import React from 'react'

function Counter({text, counter}) {
  console.log(`counter ${text} rendered...`);

  return (
    <h3>
      {text}Counter_ {counter}
    </h3>
  )
}

export default React.memo(Counter);
