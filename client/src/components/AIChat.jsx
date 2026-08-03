import {useState} from "react";
import axios from "axios";
import "../styles/AIChat.css";
import AIAvatar from "./AIAvatar";


function AIChat(){

const [open,setOpen]=useState(false);
const [input,setInput]=useState("");
const[speaking,setSpeaking]=useState(false);


const token = localStorage.getItem("token");
const [messages,setMessages]=useState([
{
sender:"ai",
text:"👋 Hello! I am your Railway AI Assistant. How can I help you?"
}
]);


// ==========================
// TEXT TO VOICE
// ==========================

const speak = (text) => {

window.speechSynthesis.cancel();

// Markdown remove karo
const cleanText = text
.replace(/\*\*/g,"")
.replace(/\*/g,"")
.replace(/#/g,"")
.replace(/`/g,"")
.replace(/_/g,"")
.replace(/\[(.*?)\]\((.*?)\)/g,"$1")
.replace(/•/g,"")
.replace(/✅/g,"")
.replace(/🚆/g,"Train")
.replace(/🎫/g,"Ticket")
.replace(/👤/g,"Profile")
.replace(/😊/g,"")
.replace(/👋/g,"Hello")

.replace(/🚂/g,"steamengine");
const speech = new SpeechSynthesisUtterance(cleanText);

speech.lang = "en-IN";
speech.rate = 0.95;
speech.pitch = 1;

speech.onstart = () => setSpeaking(true);
speech.onend = () => setSpeaking(false);

window.speechSynthesis.speak(speech);

};
// ==========================
// VOICE TO TEXT
// ==========================

const startVoice = ()=>{


const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;


if(!SpeechRecognition){

alert("Voice recognition is not supported in this browser");
return;

}


const recognition = new SpeechRecognition();


recognition.lang="en-IN";

recognition.start();



recognition.onresult=(event)=>{


const voiceText =
event.results[0][0].transcript;


setInput(voiceText);


};



};



// ==========================
// SEND MESSAGE
// ==========================

const sendMessage = async()=>{

if(!input.trim()) return;


const userMessage={

sender:"user",
text:input

};
setMessages(prev=>[
...prev,
userMessage
]);



try{

const token = localStorage.getItem("token");

const config = token
?
{
headers:{
Authorization:`Bearer ${token}`
}
}
:
{};


const res = await axios.post(

"http://localhost:5000/api/ai/chat",

{
message:input
},

config

);

const aiReply=res.data.reply;



setMessages(prev=>[

...prev,

{
sender:"ai",
text:aiReply
}

]);


// AI voice reply

speak(aiReply);



}

catch(error){


console.log(error.response?.data);


setMessages(prev=>[

...prev,

{
sender:"ai",
text:"❌ Sorry! AI is unavailable."
}

]);


}


setInput("");

};

const closeChat = ()=>{

  window.speechSynthesis.cancel();

  setOpen(false);

};

return(

<>


<div
className="ai-button"
onClick={()=>setOpen(!open)}
>
🤖
</div>



{

open && (

<div className="ai-chat">


<div className="ai-header">

<span>
🤖 Railway AI Assistant
</span>


<button 
className="close-chat"
onClick={closeChat}
>
✖
</button>


</div>
<AIAvatar speaking={speaking} />
<div className="ai-messages">


{

messages.map((msg,index)=>(


<div

key={index}

className={
msg.sender==="user"
?
"user-msg"
:
"ai-msg"
}

>

{msg.text}

</div>


))

}


</div>




<div className="ai-input">



<button

className="voice-btn"

onClick={startVoice}

>

🎤

</button>



<input

type="text"

placeholder="Ask anything..."

value={input}

onChange={(e)=>setInput(e.target.value)}

onKeyDown={(e)=>{

if(e.key==="Enter"){

sendMessage();

}

}}

/>



<button

onClick={sendMessage}

>

Send

</button>



</div>



</div>

)

}



</>

);


}


export default AIChat;