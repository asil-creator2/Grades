let main = document.getElementById("main")

function calculate(){
    let input = document.getElementById("input")

    if (input.value == "" || input.value >100 || input.value < 0){
        main.innerText = "Please Enter A Valid Mark"
    }
    else{
        if (input.value >= 90 ){
            main.innerText  = "Excellent"
        }
        else if (input.value >= 80 && input.value < 90){
            main.innerText  = "Very Good"

        }
        else if (input.value >= 70 && input.value < 80){
            main.innerText = "Good"
        }
        else if (input.value >= 60 && input.value < 70){
            main.innerText = "not bad"
        }
        else{
            main.innerHTML = "Failed"
        }

    }

}