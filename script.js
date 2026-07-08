/*====================================
GLOBAL SELECTORS
====================================*/
const dashboard = document.getElementById("dashboard");
const featureContainer = document.getElementById("featureContainer");
const cards = document.querySelectorAll(".card");
const features = document.querySelectorAll(".feature");
const backButtons = document.querySelectorAll(".backBtn");

/*====================================
DASHBOARD NAVIGATION
====================================*/

cards.forEach(card => {
    card.addEventListener("click", () => {
        const target = card.dataset.feature;
        dashboard.style.display = "none";
        features.forEach(feature => {
            feature.classList.add("hidden");
        });

        document.getElementById(target).classList.remove("hidden");
    });

});

backButtons.forEach(button => {
    button.addEventListener("click", () => {
        features.forEach(feature => {
            feature.classList.add("hidden");
        });
        dashboard.style.display = "grid";

    });

});

/*====================================
TODO LIST
====================================*/
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*====================================
SAVE TASKS
====================================*/
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));

}

/*====================================
RENDER TASKS
====================================*/
function renderTasks(){
    taskList.innerHTML = "";
    tasks.forEach((task,index)=>{
        const li = document.createElement("li");
        if(task.completed){
            li.classList.add("completed");

        }
        if(task.important){
            li.classList.add("important");
        }
        li.innerHTML = `
        <span>${task.text}</span>
        <div class="task-actions">
        <button class="importantBtn">
        ⭐
        </button>
        <button class="completeBtn">
        ✔
        </button>
        <button class="deleteBtn">
        🗑
        </button>
        </div>
        `;
        li.querySelector(".importantBtn").addEventListener("click",()=>{
            tasks[index].important=!tasks[index].important;
            saveTasks();
            renderTasks();
        });
        li.querySelector(".completeBtn").addEventListener("click",()=>{
            tasks[index].completed=!tasks[index].completed;
            saveTasks();
            renderTasks();
        });
        li.querySelector(".deleteBtn").addEventListener("click",()=>{
            tasks.splice(index,1);
            saveTasks();
            renderTasks();
        });
        taskList.appendChild(li);

    });

}

/*====================================
ADD TASK
====================================*/

function addTask(){
    const text = taskInput.value.trim();
    if(text===""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text:text,
        completed:false,
        important:false
    });
    saveTasks();
    renderTasks();
    taskInput.value="";

}
addTaskBtn.addEventListener("click",addTask);
taskInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        addTask();

    }

});

/*====================================
LOAD TASKS
====================================*/
renderTasks();
/*====================================
DAILY PLANNER
====================================*/
const plannerContainer = document.getElementById("plannerContainer");
const plannerHours = [
"06:00 AM","07:00 AM","08:00 AM","09:00 AM",
"10:00 AM","11:00 AM","12:00 PM","01:00 PM",
"02:00 PM","03:00 PM","04:00 PM","05:00 PM",
"06:00 PM","07:00 PM","08:00 PM","09:00 PM"
];
let plannerData = JSON.parse(localStorage.getItem("planner")) || {};

/*====================================
CREATE PLANNER
====================================*/
function createPlanner(){
    plannerContainer.innerHTML = "";
    plannerHours.forEach(hour => {
        const row = document.createElement("div");
        row.className = "planner-row";
        const label = document.createElement("span");
        label.textContent = hour;
        const textarea = document.createElement("textarea");
        textarea.placeholder = "Write your plan...";
        textarea.value = plannerData[hour] || "";
        textarea.addEventListener("input", () => {
            plannerData[hour] = textarea.value;
            localStorage.setItem(
                "planner",
                JSON.stringify(plannerData)
            );

        });
        row.appendChild(label);
        row.appendChild(textarea);
        plannerContainer.appendChild(row);
    });

}

createPlanner();

/*====================================
DAILY GOALS
====================================*/
const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoal");
const goalList = document.getElementById("goalList");
const goalProgress = document.getElementById("goalProgress");
let goals = JSON.parse(localStorage.getItem("goals")) || [];

/*====================================
SAVE GOALS
====================================*/

function saveGoals(){
    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

}

/*====================================
UPDATE PROGRESS
====================================*/
function updateGoalProgress(){
    const completed = goals.filter(goal => goal.completed).length;
    goalProgress.textContent =
        `${completed} of ${goals.length} Completed`;

}

/*====================================
RENDER GOALS
====================================*/
function renderGoals(){
    goalList.innerHTML = "";
    goals.forEach((goal,index)=>{
        const li = document.createElement("li");
        if(goal.completed){
            li.classList.add("completed");

        }
        li.innerHTML = `
        <span>${goal.text}</span>
        <div class="goal-actions">
            <button class="goalComplete">
            ✔
            </button>
            <button class="goalDelete">
            🗑
            </button>
        </div>

        `;
        li.querySelector(".goalComplete")
        .addEventListener("click",()=>{
            goals[index].completed =
                !goals[index].completed;
            saveGoals();
            renderGoals();

        });
        li.querySelector(".goalDelete")
        .addEventListener("click",()=>{
            goals.splice(index,1);
            saveGoals();
            renderGoals();

        });
        goalList.appendChild(li);

    });
    updateGoalProgress();

}

/*====================================
ADD GOAL
====================================*/
function addGoal(){
    const text = goalInput.value.trim();
    if(text===""){
        alert("Enter a goal");
        return;

    }
    goals.push({
        text:text,
        completed:false
    });
    goalInput.value="";
    saveGoals();
    renderGoals();
}
addGoalBtn.addEventListener("click",addGoal);
goalInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addGoal();

    }

});

/*====================================
LOAD GOALS
====================================*/

renderGoals();
/*====================================
POMODORO TIMER
====================================*/
const timerDisplay = document.getElementById("timer");
const sessionLabel = document.getElementById("sessionLabel");
const startBtn = document.getElementById("startTimer");
const pauseBtn = document.getElementById("pauseTimer");
const resetBtn = document.getElementById("resetTimer");
let workTime = 25 * 60; // 25 minutes
let timeLeft = workTime;
let timerInterval = null;

/*====================================
FORMAT TIME
====================================*/

function formatTime(seconds){
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}

/*====================================
UPDATE DISPLAY
====================================*/
function updateTimer(){
    timerDisplay.textContent = formatTime(timeLeft);

}

/*====================================
START TIMER
====================================*/
function startTimer(){
    if(timerInterval) return;
    timerInterval = setInterval(()=>{
        if(timeLeft > 0){
            timeLeft--;
            updateTimer();
        }else{
            clearInterval(timerInterval);
            timerInterval = null;
            alert("🎉 Work Session Completed!");

        }

    },1000);

}

/*====================================
PAUSE TIMER
====================================*/
function pauseTimer(){
    clearInterval(timerInterval);
    timerInterval = null;

}

/*====================================
RESET TIMER
====================================*/
function resetTimer(){
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = workTime;
    updateTimer();

}
startBtn.addEventListener("click",startTimer);
pauseBtn.addEventListener("click",pauseTimer);
resetBtn.addEventListener("click",resetTimer);
updateTimer();

/*====================================
LIVE DATE & TIME
====================================*/
const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");
function updateDateTime(){
    const now = new Date();
    const time = now.toLocaleTimeString("en-IN",{
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    });
    const date = now.toLocaleDateString("en-IN",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });
    timeElement.textContent = time;
    dateElement.textContent = date;
}
updateDateTime();
setInterval(updateDateTime,1000);

/*====================================
DYNAMIC BACKGROUND
====================================*/
function updateBackground(){
    const hour = new Date().getHours();
    if(hour >= 5 && hour < 12){
        document.body.style.background =
        "linear-gradient(135deg,#fddb92,#d1fdff)";

    }
    else if(hour >= 12 && hour < 17){
        document.body.style.background =
        "linear-gradient(135deg,#89f7fe,#66a6ff)";

    }
    else if(hour >= 17 && hour < 20){
        document.body.style.background =
        "linear-gradient(135deg,#f6d365,#fda085)";

    }
    else{
        document.body.style.background =
        "linear-gradient(135deg,#141e30,#243b55)";

    }

}
updateBackground();
setInterval(updateBackground,60000);
/*====================================
MOTIVATION QUOTES
====================================*/
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuote");
async function getQuote() {
    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";
    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {
        console.error(error);
        quoteText.textContent = "Unable to load quote.";
        quoteAuthor.textContent = "";

    }
}
newQuoteBtn.addEventListener("click", getQuote);
getQuote();

/*====================================
WEATHER WIDGET
====================================*/
const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
async function getWeather(lat, lon) {
    city.textContent = "Loading...";
    try {

        // Current Weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );
        const weatherData = await weatherResponse.json();
            city.textContent = "Current Location";
        temperature.textContent =
            weatherData.current.temperature_2m + "°C";
        humidity.textContent =
            "Humidity : " +
            weatherData.current.relative_humidity_2m + "%";
        wind.textContent =
            "Wind : " +
            weatherData.current.wind_speed_10m + " km/h";
        const code = weatherData.current.weather_code;
        if (code === 0)
            condition.textContent = "Clear Sky";
        else if (code <= 3)
            condition.textContent = "Cloudy";
        else if (code <= 67)
            condition.textContent = "Rain";
        else if (code <= 77)
            condition.textContent = "Snow";
        else if (code <= 99)
            condition.textContent = "Thunderstorm";
        else
            condition.textContent = "Unknown";

    } catch (error) {

        console.error(error);

        city.textContent = "Unable to load weather";
        temperature.textContent = "--";
        condition.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
    }

}

navigator.geolocation.getCurrentPosition(

(position) => {
    getWeather(
        position.coords.latitude,
        position.coords.longitude
    );

},

() => {

    // Default Location (Bhubaneswar)

    getWeather(20.2961, 85.8245);

});

/*====================================
THEME SWITCH
====================================*/
const themeToggle = document.getElementById("themeToggle");

/* Load Saved Theme */
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggle.checked = true;
    }
}

/* Toggle Theme */
themeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
loadTheme();

/*====================================
APPLICATION INITIALIZATION
====================================*/
window.addEventListener("load", () => {
    renderTasks();
    renderGoals();
    createPlanner();
    updateTimer();
    updateDateTime();
    updateBackground();
    getQuote();
});