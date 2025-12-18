const curentDate = document.querySelector(".cuarentDate"),
daysTag = document.querySelector(".days"),
prevNextIcon = document.querySelectorAll(".icons span");

//get new Date
let date = new Date(),
currYear = date.getFullYear(),
currMonth = date.getMonth();

const mont = ["January", "February", "March", "April", "May", "June", 
                "July", "August", "September", "October", "November", 
                "December"];

//console.log(date,currYear,currMonth);

const readerClander = () => {
  
    let firstDayMonth = new Date(currYear,currMonth,1).getDay(), //get first day of month
     LastDateOfMont = new Date(currYear,currMonth + 1,0).getDate(),//get last date of month
     LastDayOfMont = new Date(currYear,currMonth ,LastDateOfMont).getDay(),//get last day of month
     LastDateofLastMont = new Date(currYear,currMonth,0).getDate(); //get last day of previous month
    let liTag = "";

    for (let i = firstDayMonth; i > 0; i--) { // create li of priv month last day
        liTag += `<li class="inactive">${LastDateofLastMont - i + 1}</li>`;    
    }

    for (let i = 1; i <= LastDateOfMont; i++) { // create li of all days of current month
        let isToday = i === date.getDate() && currMonth === new Date().getMonth()
        &&  currYear === new Date().getFullYear() ? "active" : "";
        liTag += `<li class="${isToday}">${i}</li>`;       
    }

    for (let i = LastDayOfMont; i < 6; i++) { // create li of next month first days
        liTag += `<li class="inactive">${i - LastDayOfMont + 1}</li>`;       
    }

   // console.log(LastDateOfMont);
    curentDate.innerText = `${mont[currMonth]} ${currYear}`;
    daysTag.innerHTML = liTag;

}

readerClander();

prevNextIcon.forEach(icon => {
    icon.addEventListener("click",() => { // onClick
        //console.log(icon);

        currMonth = icon.id === "prev" ? currMonth -1 : currMonth + 1;
        
        if(currMonth < 0 || currMonth > 11)
        {
            //Make new Date
            date = new Date(currYear,currMonth);
            currYear = date.getFullYear(); //Update Year
            currMonth = date.getMonth(); //Update Mount
        }
        else
        {
            date = new Date();
        }

        readerClander();
    })
});