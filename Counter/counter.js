let count = 0;

function increment() {
    count++;
    document.getElementById("count").innerHTML = count
    document.getElementById("status").innerHTML="increasing..";
}

function decrement() {
    if (count==0){
        document.getElementById("count").innerHTML = 0
        document.getElementById("status").innerHTML="Decreasing..";
    }
    else{
        count--;
        document.getElementById("count").innerHTML = count
        document.getElementById("status").innerHTML="Decreasing..";
    }
    
}

function reset() {
    count = 0;
    document.getElementById("count").innerHTML = count
    document.getElementById("status").innerHTML="Start again..";
}
