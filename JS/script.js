function applyBooking() {
    const duration = document.getElementById("duration").value;
    const pricePerHour = 150000;
    const taxRate = 0.11;

    if (duration === "" || duration <= 0) {
        alert("Masukkan durasi yang valid");
        return;
    }

    const price = duration * pricePerHour;
    const tax = price * taxRate;
    const total = price + tax;

    document.getElementById("price").innerText = "Rp. " + price.toLocaleString();
    document.getElementById("tax").innerText = "Rp. " + tax.toLocaleString();
    document.getElementById("total").innerText = "Rp. " + total.toLocaleString();
}

// Add event listener for the "MASUKAN DAFTAR SEWA" button to redirect to index.html
document.getElementById('sewaBtn').addEventListener('click', function() {
    window.location.href = 'index.html';
});
