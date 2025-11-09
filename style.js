
let GymNew = () => {
    let Monthly_1 = 350;
    console.log(" Monthly : " + Monthly_1)
    let NumMonthly = +prompt("Enter number The months ");
    console.log(" Number of months : " + NumMonthly)
    let sumMonth = Monthly_1 * NumMonthly;
    console.log("Sum The Months : " + sumMonth)
    let discount
    if (NumMonthly == 6) {
        discount = sumMonth * (10 / 100);
        console.log("The discount : " + discount)
        sumMonth -= discount
        console.log("Sum The Months : " + sumMonth)
    }
    else if (NumMonthly == 12) {
        discount = sumMonth * (15 / 100);
        console.log("The discount : " + discount)
        sumMonth -= discount
        console.log("Sum The Months : " + sumMonth)
    }
    let personal = confirm(" personal training ")
    if (personal == true) {
        sumMonth += 200;
        console.log("personal training : 200")
        console.log("personal training the : " + sumMonth)
    }
    let vat = sumMonth * (14 / 100)
    console.log(" Add 14% : " + vat)
    let sumTotal = vat + sumMonth;
    console.log("Total the : " + sumTotal)
}

let Simple = () => {
    let price = +prompt(" The price : ")
    let quantity = +prompt(" The quantity :")
    let SumSim = price * quantity;
    console.log(" Sum The : " + SumSim)
    if (SumSim >= 1000) {
        console.log(" Free shipping ")
    } else if (SumSim < 1000) {
        SumSim += 60
        console.log(" Sum : " + SumSim)
    }
    let discount = prompt("discount name")
    if (discount == "mohamed20") {
        let sumDis = SumSim * (10 / 100);
        console.log("The Discount : " + sumDis)
        SumSim -= sumDis
        console.log("Sum The Discount : " + SumSim)
    }
    let vat = SumSim * (14 / 100)
    console.log("add 14% : " + vat)
    SumSim += vat
    console.log("The Total : " + SumSim)


}

let Electricity = () => {
    let Kw
    let First = +prompt("kWh");
    if (First <= 100) {
        Kw = First * (0.75);
        console.log("The First : " + Kw)
    } else {
        Kw = (100 * 0.75) + ((First - 100) * (1.2));
        console.log("The First : " + Kw)
    }
    let service = 5
    Kw += service
    console.log("Optional service : " + service)
    console.log("Sum The : " + Kw)
    let vat = Kw * (14 / 100);
    Kw += vat
    console.log("Vat The : " + vat)
    console.log("Total The : " + Kw)
}

let Grader = () => {
    let grade = +prompt("Entar The Number")
    if (grade <= 97) {
        grade += 3;
    }
    if (grade >= 85 && grade <= 100) {
        console.log(` gradr " A " : ` + grade)
    } else if (grade >= 75 && grade <= 84) {
        console.log(` gradr " B " : ` + grade)
    } else if (grade >= 65 && grade <= 74) {
        console.log(` gradr " C " : ` + grade)
    } else if (grade >= 50 && grade <= 64) {
        console.log(`gradr  " D " : ` + grade)
    } else if (grade >= 0 && grade <= 49) {
        console.log(`gradr " F " : ` + grade)
    } else {
        grade <= 0
        console.log(" erorr ")
    }

}

let Mobile = () => {
    let MobileNum = +prompt("Entar The Number")
    let Apply = MobileNum * (2 / 100);
    console.log("Apply Numder : " + Apply)
    MobileNum += Apply
    console.log("Sum Numder : " + MobileNum)
    let vat = MobileNum * (14 / 100)
    console.log("VAt Numder : " + vat)
    MobileNum += vat
    console.log("Total Numder : " + MobileNum)
}

let Fuel = () => {
    let Fuel = +prompt("liters number")
    let x = Fuel * 12;
    let discount
    console.log("sum Number : " + x)
    let cash = confirm(" Apply Cash")
    if (cash == true) {
        discount = x * (5 / 100)
        console.log("discount sum :" + discount)
        x -= discount;
        console.log("Total discount the : " + x)
    }
    let vat = x * (14 / 100)
    console.log("VAt Numder : " + vat)
    x += vat
    console.log("Total Numder : " + x)


}
let Currency = () => {
    let USD = +prompt("Number The ")
    let sum = USD * 48;
    console.log("Sum The : " + sum)
    if (USD > 0) {
        let commission = sum * (3 / 100);
        console.log("Commission the :" + commission);
        sum -= commission;
        console.log("Total the :" + sum);
    }

}

let Parking = () => {
    let hours = +prompt("Number hours ")
    let Sum
    if (hours >= 0) {
        Sum = (hours * 5)
        console.log("sum the : " + Sum)
    } else {
        Sum = (2 * 5) + ((hours - 2) * 5)
        console.log("sum the : " + Sum)
    }
}

let Cinema = () => {
    let Cinema = +prompt("Entr The Number Ticket");
    let Ticket = Cinema * 100;
    console.log("Sum Ticket : " + Ticket);
    let glas = confirm("The glasses 3D ")
    if (glas == true) {
        glas = 20
        console.log(" The glas 3D : " + glas);
        Ticket += glas
        console.log(" The glas Sum : " + Ticket);
    }
    let Student = confirm("The Student ")
    if (Student == true) {
        let sum = Ticket * (15 / 100);
        console.log(" discount Student : " + sum);
        Ticket -= sum
        console.log("Sum Ticket The Student : " + Ticket);
    }
    let vat = Ticket * (14 / 100);
    console.log(" Tha add Vat : " + vat);
    Ticket += vat;
    console.log(" Total The : " + Ticket);


}

let Restaurant = () => {
    let sum = +prompt("Enter total bill");
    let people = +prompt("Enter The people");
    console.log("sum bill : " + sum);
    let service = sum * (12 / 100);
    console.log("sum service : " + service);
    sum += service;
    console.log("sum bill : " + sum);
    let vat = sum * (14 / 100);
    console.log("sum The vat : " + vat);
    sum += vat;
    console.log("Total The  : " + sum);
    let peopl = sum / people
    console.log("Total The  people : " + peopl);
}
