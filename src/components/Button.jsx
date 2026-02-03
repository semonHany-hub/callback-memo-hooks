import React from 'react'

function Button({children, handler}) {
  console.log(`button ${children} rendered...`);

  return (
    <button onClick={()=>handler()}>
      {children}
    </button>
  )
}

export default React.memo(Button);
