//select html DOM elements
const hourEl = document.querySelector('.hour')

const minuteEl = document.querySelector('.minute')

const secondEl = document.querySelector('.second')

const timeEl = document.querySelector('.time')

const dateEl = document.querySelector('.date')

const toggle = document.querySelector('.toggle')


//here we create the day and month arrays
const days = ["Sunday" , "Monday" , "Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday" ]

const months = ["Jan" , "Feb" , "Mar" , "Apr" , "May" ,  "Jun" , "Jul" , "Aug" , 
    "Sep" , "Oct" , "Nov" , "Dec"
]

//here we toggle the dark and light mode 
toggle.addEventListener('click' ,(event) =>{

//here we checks if the <html> elements has a class called dark
    const html = document.querySelector('html')

    if(html.classList.contains('dark')){
        html.classList.remove('dark')
        event.target.innerHTML = 'Dark mode'
    }
    else{
        html.classList.add('dark')
        event.target.innerHTML = 'Light mode'
    }


})

//here we updating the time and clock hands
function setTime(){
    const time = new Date();
    const month = time.getMonth()
    const day = time.getDay()
    const date = time.getDate()
    const hours = time.getHours()

//here hours>=13 means afternoon or evening
//eg:15:00(3 PM)---- 15 % 12 = 3
    const hoursForClock = hours >= 13 ? hours % 12 : hours
    const minutes = time.getMinutes()
    const seconds = time.getSeconds()
    const ampm = hours >=12 ? 'PM' : 'AM'
   
//here we rotate(angle) of the clock hand
//a clock is a full circle---360 degrees
//each hour=30degree
//each minute=6 degree
//each second=6 degree
    hourEl.style.transform = `translate(-50% , -100%) rotate(
    ${scale(hoursForClock , 0 , 12 , 0 , 360)}deg)`

    minuteEl.style.transform = `translate(-50% , -100%) rotate(
    ${scale(minutes , 0 , 60 , 0 , 360)}deg)`

    secondEl.style.transform = `translate(-50% , -100%) rotate(
    ${scale(seconds, 0 , 60 , 0 , 360)}deg)`

    timeEl.innerHTML = `${hoursForClock}:${minutes < 10 ? 
        `0${minutes}` : minutes} ${ampm}`

    dateEl.innerHTML = `${days[day]} , ${months[month]} <span class="circle">
    ${date}</span>`

   
}

//this is a mathematical fromula to map a number from one range to another
const scale = (num , in_min , in_max , out_min , out_max)=>{
    return (num - in_min) * (out_max - out_min) / (in_max -
        in_min) + out_min;
    
}

//calling the functions
setTime()

setInterval(setTime , 1000)