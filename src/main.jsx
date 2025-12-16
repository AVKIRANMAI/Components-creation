// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'

// import Navbar from './Navbar'
// import Content from './Content'
// import Footer from './Footer'

// function Mainpage(){
//   return(
//     <div>
//       <Navbar />
//       <Content />
//       <Footer />
//     </div>
//   )
// }
// export default Mainpage;
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './Navbar'
import Content from './Content'
import Footer from './Footer'

function Mainpage(){
return(
<div>
<Navbar />
<Content />
<Footer />
</div>
)
}

createRoot(document.getElementById('root')).render(
<StrictMode>
<Mainpage />
</StrictMode>
)