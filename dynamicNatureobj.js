let obj={
    name:"amrita",
    course:"fsd",
    accountBalance:10000,
    get balance() {
        console.log(this.accountBalance);
    },
    set  updateBalance(value){
        this.accountBalance=value;

    }
}
obj.balance
obj.supdateBalance=50000
console.log(obj.name)
obj.name="new student";
console.log(obj.name)