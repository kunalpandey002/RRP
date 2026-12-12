import { useState, useRef, useEffect } from "react";
import axios from "axios";
import AIAvatar from "../../components/AIAvatar";
import "../../styles/AIAssistant.css";

function AIAssistant() {

const [messages,setMessages]=useState([
{
sender:"ai",
text:"👋 Hello! I am your Railway AI Assistant. How can I help you today?"
}
]);

const[input,setInput]=useState("");

const[speaking,setSpeaking]=useState(false);

const[typing,setTyping]=useState(false);

const chatEndRef=useRef(null);


// ===============================
// Auto Scroll
// ===============================

useEffect(()=>{

chatEndRef.current?.scrollIntoView({
behavior:"smooth"
});

},[messages,typing]);


// ===============================
// Text To Speech
// ===============================

const speak=(text)=>{

window.speechSynthesis.cancel();

const cleanText=text
.replace(/\*/g,"")
.replace(/#/g,"")
.replace(/`/g,"")
.replace(/_/g,"")
.replace(/😊/g,"")
.replace(/👋/g,"")
.replace(/🎫/g,"")
.replace(/🚆/g,"")
.replace(/✅/g,"");

const speech=new SpeechSynthesisUtterance(cleanText);

speech.lang="en-IN";

speech.rate=1;

speech.pitch=1;

speech.onstart=()=>setSpeaking(true);

speech.onend=()=>setSpeaking(false);

window.speechSynthesis.speak(speech);

};


// ===============================
// Voice Input
// ===============================

const startVoice=()=>{

const SpeechRecognition=
window.SpeechRecognition||
window.webkitSpeechRecognition;

if(!SpeechRecognition){

alert("Speech Recognition Not Supported");

return;

}

const recognition=new SpeechRecognition();

recognition.lang="en-IN";

recognition.start();

recognition.onresult=(event)=>{

setInput(event.results[0][0].transcript);

};

};


// ===============================
// Send Message
// ===============================

const sendMessage=async()=>{

if(!input.trim()) return;

const userMessage={
sender:"user",
text:input
};

setMessages(prev=>[
...prev,
userMessage
]);

const currentMessage=input;

setInput("");

setTyping(true);

try{

const token=localStorage.getItem("token");

const headers={};

if(token){

headers.Authorization=`Bearer ${token}`;

}

const res=await axios.post(

"https://rrp-z2yc.onrender.com/api/ai/chat",

{
message:currentMessage
},

{
headers
}

);

setTyping(false);

const aiReply=res.data.reply;

setMessages(prev=>[
...prev,
{
sender:"ai",
text:aiReply
}
]);

speak(aiReply);

}

catch(error){

setTyping(false);

setMessages(prev=>[
...prev,
{
sender:"ai",
text:"❌ Sorry! AI Server is currently unavailable."
}
]);

}

};


// ===============================
// Clear Chat
// ===============================

const clearChat=()=>{

window.speechSynthesis.cancel();

setMessages([
{
sender:"ai",
text:"👋 Chat cleared. How can I help you?"
}
]);

};


// ===============================
// UI
// ===============================

return(

<div className="assistant-page">

<div className="assistant-header">

<div>

<h2>
🤖 Railway AI Assistant
</h2>

<p>
Your Smart Railway Travel Companion
</p>

</div>

<button
className="clear-btn"
onClick={clearChat}
>

Clear Chat

</button>

</div>



<div className="assistant-body">

<AIAvatar speaking={speaking}/>

<div className="chat-box">

{

messages.map((msg,index)=>(

<div
key={index}
className={
msg.sender==="user"
?
"user-message"
:
"ai-message"
}
>

{msg.text}

</div>

))

}

{

typing&&(

<div className="typing">

AI is typing...

</div>

)

}

<div ref={chatEndRef}></div>

</div>

</div>



<div className="assistant-input">

<button
className="voice-button"
onClick={startVoice}
>

🎤

</button>

<input

type="text"

placeholder="Ask anything about trains..."

value={input}

onChange={(e)=>setInput(e.target.value)}

onKeyDown={(e)=>{

if(e.key==="Enter"){

sendMessage();

}

}}

 />

<button
className="send-button"
onClick={sendMessage}
>

Send

</button>

</div>

</div>

);

}

export default AIAssistant;