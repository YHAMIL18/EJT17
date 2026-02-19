function fibo()
{
    var n=parseInt(document.getElementById("num").value);
    let fibo = [];
    let a = 0, b = 1;

    for (let i = 0; i < n; i++) {
        fibo.push(a);
        let temp = a + b;
        a = b;
        b = temp;
    }
    alert("la serie fibo es: "+fibo);s
    document.writeln("el fibonacci es: "+fibo);
}