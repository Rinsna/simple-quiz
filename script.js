function checkAnswer(){
    const options =document.getElementsByName('ans')
    let selected=null;

    for (let opt of options){
        if(opt.checked){
            selected=opt.value;
            break;
        }
    }

    const result=document.getElementById("result");
    if(selected===null){
        result.textContent="Choose an answer"
        result.style.color='orange';
    }
    else if (selected ==='Paris')
        {
            result.textContent='Correct!🎉';
            result.style.color="green";

    }
    else {
        result.textContent="Wrong Answer😢.Try again!";
        result.style.color="Red";
    }
}