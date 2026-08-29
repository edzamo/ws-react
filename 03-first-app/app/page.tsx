import { CSSProperties } from 'react';
import './Custom.css'

// example using a custom CSS file to style the page
// The styles in Custom.css will be applied to this page and its children
// Class names defined in Custom.css can be used in this component and its children

/*
Curly braces in react
Curly braces { } are special syntax in JSX. It is used to evaluate a JavaScript expression during compilation. A JavaScript expression can be a variable, function, an object, or any code that resolves into a value.

Let’s take an example.



 const greenStyle={color: 'green'} 
<Box style={greenStyle} />


which is the same as

<Box style={‌{color: 'green'}} />

*/


const styles: { innerDivStyle: CSSProperties } = {
  innerDivStyle: {
    backgroundColor: 'lightgreen',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    fontSize: '18px',
    fontWeight: 'bold',
  }
}

//store jsx elements in variables
const welcomeMessage = <h1>Welcome to the First App!</h1>;
const welcomeMessage2 = <h1 style={{ color: 'blue' }}>Welcome to the First App!</h1>;



export default function Home() {
  return (
    <div style={{ backgroundColor: 'lightblue', padding: '30px' }}>

      {/* <div className="innerdiv">   </div>*/}

      <div style={styles.innerDivStyle}>
        Welcome to the First App!
        {welcomeMessage}
        {welcomeMessage2}
      </div>



    </div>
  );
}
