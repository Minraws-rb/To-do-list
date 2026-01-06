const chalk = require('chalk');
var r1 = require('readline-sync');
let list = [];
function addTask() {
    let index =list.length++;
    let name = r1.question("Enter your task: ");
    let priority = r1.question("Rank its priority out of 5: ");
    let status = "Incomplete";
    list.push({index, name, priority, status,});
};
function viewTask(){
    console.log("Default - Enter 1!");
    console.log("Sort according to the priority - Enter 2!");
    console.log("Incomplete tasks - Enter 3!");
    console.log("Completed task - Enter 4!");
    console.log("Cancelled task - Enter 5!");
    tag = r1.question("Enter here: ");
    if(tag == 1){
        console.log(`ALL TASK!!`)
        list.forEach(task =>{
            let colorstatus = task.status =='Incomplete'?chalk.red(task.status): chalk.green(task.status);
            let star = "";
            for(let i = 1; i<=Number(task.priority); i++){
                 star = star + '★';
            }
            console.log(`${task.index}. ${task.name}-${colorstatus}-${chalk.yellowBright.bold(star)}`);
        })
    }
    else if(tag == 2){
        console.log("Important tasks: ");
        let n = list.length;
        let temp = "";
        const sortedlist = [...list].sort()
        sortedlist.forEach(task =>{
            let colorstatus = task.status =='Incomplete'?chalk.red(task.status): chalk.green(task.status);
            let star = "";
            for(let i = 1; i<=Number(task.priority); i++){
                 star = star + '★';
            }
            console.log(`${task.index}. ${task.name}-${colorstatus}-${chalk.yellowBright.bold(star)}`);
        })
        
    }
    
};
function removeTask(){
    let yourtask = r1.question("Enter the task you want to remove");
    const rlist = list.find(task=>{
        if(yourtask.toLowerCase()== task.name.toLowerCase()){
            task.status = 'cancelled';
            return true;
        }
    })
    console.log(`Cancelled task: ${rlist}`);
};
while(true){
    let choice  = r1.question("Enter your Choice:");
    switch(choice) {
        case '0':
            console.log(chalk.blue("Exiting Program!!! bye bye"));
            process.exit();
        case "1":
            addTask();
            break;
        
        case "2":
            viewTask();
            break;
        
        case "3":
            removeTask();
            break;

        default:
            console.log("Invalid Choice!!");
        
            

    }

}
