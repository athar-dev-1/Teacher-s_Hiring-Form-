function hiring(){
    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let experience = Number(document.getElementById("experience").value);
    let percentage = Number(document.getElementById("percentage").value);

    let result = "";

    if(age < 20 || experience < 2 || percentage < 80){
        result = "Sorry " + name + ", you are not eligible for the job.";
    } else {
        result = "Congrats " + name + ", you are eligible for the job!";
    }

    document.getElementById("output").innerText = result;
}
