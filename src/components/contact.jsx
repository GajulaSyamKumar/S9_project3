import { Link } from "react-router-dom"
import "../components/styles.css"

function contact(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">contact</Link>
        <br></br>
        <h1>This is contact page</h1>
       <div class="error">
       <h2>About Me</h2>
       <img src="../public/shinchan.jpg"></img>
<ul>
    
  <li>Name:Gajula Syam Kumar</li>
  <li>Id no:2500030008</li>
  <li>E-mail:Syamkumargajula@mail.com</li> 
  <li>Moblie no:9347719773</li>
  <li>City: Guntur</li>
  <li>Address:Sri Nagar Colony, Guntur</li>
</ul>
</div>
        </div>        
        </>
    )
}

export default contact