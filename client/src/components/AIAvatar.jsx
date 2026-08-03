import "../styles/AIAvatar.css";

function AIAvatar({speaking}){

return(

<div className="avatar-container">

<div className={`avatar ${speaking?"talking":""}`}>

<div className="hair"></div>

<div className="face">

<div className="eyes">

<span></span>

<span></span>

</div>

<div className={`mouth ${speaking?"open":""}`}></div>

</div>

</div>

</div>

);

}

export default AIAvatar;