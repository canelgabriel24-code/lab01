function calcular() {
    let precio = parseFloat(document.getElementById("precio").value);
    let cantidad = parseFloat(document.getElementById("cantidad").value);
    let pago = parseFloat(document.getElementById("pago").value);

    if (isNaN(precio) || isNaN(cantidad)) {
        alert("Por favor ingresa valores válidos");
        return;
    }

    let subtotal = precio * cantidad;
    let recargo = subtotal * pago;
    let total = subtotal + recargo;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("recargo").innerText = recargo.toFixed(2);
    document.getElementById("total").innerText = total.toFixed(2);
}