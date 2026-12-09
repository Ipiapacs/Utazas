var ar = document.querySelector(".cost");
var fo = document.querySelector(".fo");

document.querySelector(".calculation").addEventListener('click', () => {
    var fo = document.querySelector(".fo").value;
    var ar = document.querySelector(".cost").innerHTML;

    var koltseg = new Koltseg(parseInt(fo), parseInt(ar));
    var vegosszeg = koltseg.utazasKoltseg();

    document.querySelector(".costet").innerHTML = vegosszeg;
})