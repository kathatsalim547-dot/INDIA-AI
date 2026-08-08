const form=document.querySelector("#form"), msg=document.querySelector("#message"), chat=document.querySelector("#chat"), image=document.querySelector("#image"), preview=document.querySelector("#preview");
function add(text,who){const row=document.createElement("div");row.className="msg "+who;const b=document.createElement("div");b.className="bubble";b.textContent=text;row.appendChild(b);chat.appendChild(row);chat.scrollTop=chat.scrollHeight;return b}
image.onchange=()=>{preview.textContent=image.files[0]?`📷 ${image.files[0].name}`:""};
msg.oninput=()=>{msg.style.height="auto";msg.style.height=Math.min(msg.scrollHeight,120)+"px"};
form.onsubmit=async e=>{e.preventDefault();const text=msg.value.trim(),file=image.files[0];if(!text&&!file)return;document.querySelector(".welcome")?.remove();if(text)add(text,"user");if(file)add("📷 Image sent","user");msg.value="";msg.style.height="auto";preview.textContent="";
const ai=add("Thinking…","ai");const fd=new FormData();fd.append("message",text);if(file)fd.append("image",file);
try{const r=await fetch("/api/chat",{method:"POST",body:fd});const d=await r.json();ai.textContent=d.answer||d.error||"Something went wrong."}catch{ai.textContent="Server se connection nahi ho pa raha. Please try again."}chat.scrollTop=chat.scrollHeight};
