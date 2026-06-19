window.addEventListener("load" , currentDate);

   function currentDate() {
    let div = document.querySelector("div#current-Date");
    let newDate = new Date();
    let year = newDate.getFullYear();
    let month = newDate.getMonth() + 1;
    if (month < 10) month = "0" + month;
    let date = newDate.getDate();
    if (date < 10) date = "0" + date;
    div.textContent = year + " - " + month + " - " + date ;
   }