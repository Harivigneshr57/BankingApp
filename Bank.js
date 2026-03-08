let arr = JSON.parse(localStorage.getItem("userData")) || [];
let arr1 = JSON.parse(localStorage.getItem("histories")) || [];
let b;

$("#signup").on("click", (e) => {
    e.preventDefault();
    let holdername;
    if($("#name").val()!=""&&(/^[A-Za-z ]+$/).test($("#name").val())){
        holdername = $("#name").val();
        let accountnumber = Math.floor(Math.random() * 10000000000);
        let pin;
        if($("#spin").val()!=""&&Number($("#spin").val())>999&&Number($("#spin").val())<10000){
            pin = $("#spin").val();

            b = new Bank(holdername,accountnumber,0,pin);

            arr.push(b);
    
            localStorage.setItem("userData", JSON.stringify(arr));
            $("#body").css({"display":"block"});
            $("#logins").css({"display":"none"})
            $(".firstletter")[0].innerText = holdername[0].toUpperCase();
            $("#accountnumber")[0].innerText = accountnumber;
            $("#total")[0].innerText = "Balance : $0";
            $("#holdername")[0].innerText = holdername;
            $("#empty").css({"display":"flex"});
            $("#welcome")[0].innerText = "Welcome, "+holdername[0].toUpperCase()+holdername.slice(1).toLowerCase(); 
            console.log("User saved successfully");
        }
        else{
            $("#spin").css({
                "background-color": "#ffcccc",
                "border": "2px solid red",
                "color": "white"
            });
            clear();
            $("#error")[0].innerText = "Enter valid Pin!!";
        }
    }
    else{
        $("#name").css({
            "background-color": "#ffcccc",
            "border": "2px solid red",
            "color": "white"
        });
        clear();
        $("#error")[0].innerText = "Enter valid Name!!";
    }
});

$("input").on("click", (e) => {
    $(e.target).css({
        "background-color": "#ffffff",
        "border": "2px solid #ddd",
        "color": "black"
    });
    $("#error")[0].innerText = "";
});


$("#signin").on("click", (e) => {
    e.preventDefault();
    let check = false;
    let data = JSON.parse(localStorage.getItem("userData")) || [];

    let accountnumber = $("#laccountno").val();
    let pin = $("#lpin").val();
    if(pin>=1000&&pin<=9999){
        let emp = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].accountNo == accountnumber && data[i].accountpin == pin) {
                clear();
                console.log(typeof data[i].accountBalance)
                b = new Bank(data[i].holderName,data[i].accountNo,data[i].accountBalance,data[i].accountpin);
                check = true;
                logined(i, data);  
                $("#logins").css({display:"none"});
                $("#body").css({display:"block"});
                $(".firstletter")[0].innerText = data[i].holderName[0].toUpperCase();
                $("#accountnumber")[0].innerText = accountnumber;
                $("#total")[0].innerText ="Balance : $"+ data[i].accountBalance;
                $("#holdername")[0].innerText = data[i].holderName;
                for(let j=0;j<arr1.length;j++){
                    if(arr1[j].accountnumber == data[i].accountNo){
                        emp = true;
                        $("#empty").css({"display":"none"});
                        if(arr1[j].what == "deposit"){
                            document.querySelector(".historybody").insertAdjacentHTML("afterbegin",`<div class="transactions">
                            <div class="whichaction">
                                <div class="actionicon flex">
                                    <div class="actionarrows flex">
                                        <i class="fas fa-arrow-down"></i>
                                    </div>
                                    <div class="time">
                                        <h2>${arr1[j].decs}</h2>
                                        <p>${arr1[j].date}</p>
                                    </div>
                                </div>
                            </div>
                            <h5 id="actionamounts">$${arr1[j].transamount}</h5>
                        </div>`)
                        } 
                        else{
                            document.querySelector(".historybody").insertAdjacentHTML("afterbegin",`<div class="transactions">
                                <div class="whichaction">
                                    <div class="actionicon flex">
                                        <div class="actionarrow flex">
                                            <i class="fas fa-arrow-up"></i>
                                        </div>
                                        <div class="time">
                                            <h2>${arr1[j].decs}</h2>
                                            <p>${arr1[j].date}</p>
                                        </div>
                                    </div>
                                </div>
                                <h5 id="actionamounts">-$${arr1[j].transamount}</h5>
                            </div>`)
                        }
                    }
                }
                $(".historybody").css({"display":"flex"})
                $("#welcome")[0].innerText = "Welcome, "+data[i].holderName[0].toUpperCase()+data[i].holderName.slice(1).toLowerCase();
                break;
            }
        }
        if(!emp){
            $("#empty").css({"display":"flex"});
        }
    }
    if (!check) {
        $("#laccountno").css({
            "background-color": "#ffcccc",
            "border": "2px solid red",
            "color": "white"
        });
        $("#lpin").css({
            "background-color": "#ffcccc",
            "border": "2px solid red",
            "color": "white"
        });
        clear();
        $("#error1")[0].innerText = "No Account Found!!";
        console.log("No user found");
    }
});

function logined(i, data) {
    console.log("Welcome:", data[i].holderName);
}

$("#create").on("click", () => {
    $(".signinform").css({ display: "flex" });
    $(".loginform").css({ display: "none" });
});

$("#sign").on("click", () => {
    $(".signinform").css({ display: "none" });
    $(".loginform").css({ display: "flex" });
});

$("#depo").on("click",()=>{
    $(".amountactions").css({display:"flex"});
    $("#whatmoney")[0].innerText = "DEPOSIT MONEY";
    $("#transfer").text("DEPOSIT MONEY");
    $("#error2")[0].innerText = "";
})

$("#with").on("click",()=>{
    $(".amountactions").css({display:"flex"});
    $("#whatmoney")[0].innerText = "WITHDRAW MONEY";
    $("#transfer").text("WITHDRAW MONEY");
    $("#error2")[0].innerText = "";
})


$("#transfer").on("click",(e)=>{
    e.preventDefault();
    let amount = $("#transferamount").val();
    if(amount>0&&amount<=100000){
        let desc = $("#desc").val();
        if($("#transfer")[0].innerText == "DEPOSIT MONEY"){
            if(desc.length == 0)desc = "Deposit";
            b.deposit(+amount);
            clear();
            for(let i=0;i<arr.length;i++){
                if(arr[i].accountNo == b.accountNo){
                    arr[i] = b;
                }
            }
            localStorage.setItem("userData",JSON.stringify(arr))
            $(".amountactions").css({display:"none"});
            let history = {
                transamount : amount,
                date : new Date().toLocaleString("en-US", { hour12: true }),
                decs : desc,
                accountnumber : b.accountNo,
                what : "deposit"
            }
            arr1.push(history);
            localStorage.setItem("histories", JSON.stringify(arr1));
                $("#total")[0].innerText ="Balance : $"+ b.accountBalance;
                $("#empty").css({display:"none"});
                document.querySelector(".historybody").insertAdjacentHTML("afterbegin",`<div class="transactions">
                <div class="whichaction">
                    <div class="actionicon flex">
                        <div class="actionarrows flex">
                            <i class="fas fa-arrow-down"></i>
                        </div>
                        <div class="time">
                            <h2>${desc}</h2>
                            <p>${new Date().toLocaleString("en-US", { hour12: true })}</p>
                        </div>
                    </div>
                </div>
                <h5 id="actionamount">$${amount}</h5>
            </div>`)
        }
        else if($("#transfer")[0].innerText == "WITHDRAW MONEY"){
            if(!(amount > b.getBalnce())){
                if(desc.length == 0)desc = "Withdraw";
                b.withdraw(+amount);
                clear();
                for(let i=0;i<arr.length;i++){
                    if(arr[i].accountNo == b.accountNo){
                        arr[i] = b;
                    }
                }
                localStorage.setItem("userData",JSON.stringify(arr))
                $(".amountactions").css({display:"none"});
                let history = {
                    transamount : -amount,
                    date : new Date().toLocaleString("en-US", { hour12: true }),
                    decs : desc,
                    accountnumber : b.accountNo,
                    what : "withdraw"
                }
                arr1.push(history);
                localStorage.setItem("histories", JSON.stringify(arr1));
                $("#total")[0].innerText ="Balance : $"+ b.accountBalance;
                $("#empty").css({display:"none"});
                document.querySelector(".historybody").insertAdjacentHTML("afterbegin",`<div class="transactions">
                <div class="whichaction">
                    <div class="actionicon flex">
                        <div class="actionarrow flex">
                            <i class="fas fa-arrow-up"></i>
                        </div>
                        <div class="time">
                            <h2>${desc}</h2>
                            <p>${new Date().toLocaleString("en-US", { hour12: true })}</p>
                        </div>
                    </div>
                </div>
                <h5 id="actionamounts">$-${amount}</h5>
            </div>`)
            }
            else{
                $("#transferamount").css({
                    "background-color": "#ffcccc",
                    "border": "2px solid red",
                    "color": "white"
                });
                clear();
                $("#error2")[0].innerText = "Insufficient Balance!!";
            }
        }
    }
    else{
        $("#transferamount").css({
            "background-color": "#ffcccc",
            "border": "2px solid red",
            "color": "white"
        });
        clear();
        $("#error2")[0].innerText = "maximum amount to withdraw or deposit : 1000000!!";
    }
})

$("#close").on("click",()=>{
    $(".amountactions").css({display:"none"});
    $("#transferamount").css({
        "background-color": "#ffffff",
        "border": "2px solid #ddd",
        "color": "black"
    })
    $("#error2")[0].innerText = "";
    clear();
})

class Bank{
    constructor(holderName,accountNo,accountBalance,accountpin){
        this.holderName = holderName;
        this.accountNo = accountNo;
        this.accountBalance = accountBalance;
        this.accountpin = accountpin;
    }

    deposit(amount){
        return this.accountBalance+=amount;
    }

    withdraw(amount){
        return this.accountBalance-=amount;
    }

    getBalnce(){
        return this.accountBalance;
    }

    showDetails(){
        return "Account Holder : "+this.holderName+"\nAccount Number : "+accountnumber+"\nAccount Balance : "+this.accountBalance;
    }
}

function clear(){
    $("input").each(function(){
        $(this).val("");
    });
}

$("#logout").on("click",()=>{
    clear();
    $("#body").css("display","none");
    $("#logins").css("display","block");
    $(".historybody").find("div").remove();
    $(".loginform").css("display","flex");
    $(".signinform").css("display","none");
})