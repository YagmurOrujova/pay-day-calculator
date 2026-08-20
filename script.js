function getNextPayDay() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate()


    let targetYear = currentYear;
    let targetMonth = currentMonth;



    if (currentDay > 15){
        targetMonth += 1;
        if (targetMonth > 11){
            targetMonth = 0;
            targetYear += 1;
        }
    }


    let payDay = new Date(targetYear, targetMonth, 15)
    const dayOfWeek = payDay.getDay();

    if(dayOfWeek === 6){
        payDay.setDate(payDay.getDate() - 1);
    }
    else if(dayOfWeek === 0){
        payDay.setDate(payDay.getDate() - 2);
    }


    const day = String(payDay.getDate()).padStart(2, "0");
    const month = String(payDay.getMonth() + 1).padStart(2, "0");
    const year = payDay.getFullYear();


    return `${day}.${month}.${year}`;

}

console.log(getNextPayDay());

