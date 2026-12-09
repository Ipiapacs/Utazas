class Koltseg{
    #fo;
    #ar;

    constructor(fo, ar){
        this.setFo(fo);
        this.setAr(ar);
    }

    setFo(fo){
        this.#fo = fo;
    }

    setAr(ar){
        this.#ar = ar;
    }

    getFo(){
        return this.#fo;
    }

    getAr(){
        return this.#ar;
    }

    utazasKoltseg(){
        if (this.getFo() == 1) {
            return this.getAr();
        } else if (this.getFo() == 2) {
            return this.getAr() +  this.getAr() / 2;
        } else if (this.getFo() == 3) {
            return this.getAr() * 2;
        } else if (this.getFo() >= 4) {
            return this.getAr() * 2.5;
        } else {
            return "Nem megfelelő érték";
        }
    }

    
}