const habits = [
"🌅 Wake Up 6:00 AM",
"🚶 Morning Walk",
"📚 Read / Audiobook",
"🍳 Healthy Breakfast",
"🎨 Design Learning",
"💻 Design Practice",
"📂 Portfolio Work",
"💪 Workout",
"🎬 Video Editing",
"📝 Journal",
"🚫 No Reels",
"🚫 No Porn",
"😴 Sleep Before 10 PM"
];

const tbody = document.getElementById("tbody");

function loadTable(){

tbody.innerHTML="";

habits.forEach((habit,index)=>{

let row=document.createElement("tr");

let html=`<td>${habit}</td>`;

let completed=0;

for(let day=1;day<=31;day++){

let key=`habit_${index}_${day}`;

let checked=localStorage.getItem(key)==="true" ? "checked":"";

if(checked) completed++;

html+=`
<td>
<input
type="checkbox"
data-key="${key}"
${checked}>
</td>`;

}

let percent=Math.round((completed/31)*100);

html+=`<td class="progress">${percent}%</td>`;

row.innerHTML=html;

tbody.appendChild(row);

});

attachEvents();

updateDashboard();

}

function attachEvents(){

document.querySelectorAll("input[type=checkbox]")

.forEach(box=>{

box.addEventListener("change",()=>{

localStorage.setItem(box.dataset.key,box.checked);

loadTable();

});

});

}

function updateDashboard(){

let total=document.querySelectorAll("input").length;

let done=document.querySelectorAll("input:checked").length;

let overall=Math.round((done/total)*100);

document.getElementById("overall").innerHTML=overall+"%";

document.getElementById("done").innerHTML=done;

let streak=0;

for(let i=1;i<=31;i++){

let completed=true;

for(let h=0;h<habits.length;h++){

let key=`habit_${h}_${i}`;

if(localStorage.getItem(key)!=="true"){

completed=false;

break;

}

}

if(completed)

streak++;

}

document.getElementById("streak").innerHTML=streak;

}

loadTable();