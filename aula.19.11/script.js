function converter() {
    let c = document.getElementById("celsius").value;
    
    if (c === "") {
    document.getElementById("resultado").innerText = "Digite um valor!";
    return;
    }
    
    let f = (c * 9/5) + 32;
    
    document.getElementById("resultado").innerText =
    `${c}°C = ${f.toFixed(2)}°F`;
    }
    
    