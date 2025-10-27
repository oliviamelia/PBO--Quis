class Karyawan{
    constructor(name, gaji){
        this.nama = name;
        this.gaji = gaji;
    }
    hitungBonus(){
        return 0;
    }
}

class KaryawanTetap extends Karyawan{
    hitungBonus(){
        return this.gaji * 0.10;
    }
}

class KaryawanKontrak extends Karyawan {
    hitungBonus(){
        return this.gaji * 0.05;
    }
}

const daftarKaryawan = [
    new KaryawanTetap("Budi", 8000000),
    new KaryawanKontrak("Sita", 6000000)
];

let totalBonus = 0;
 
for (let karyawan of daftarKaryawan) {
    const bonus = karyawan.hitungBonus();
    totalBonus += bonus;
    console.log(`${karyawan.nama} mendapatkan bonus: Rp${bonus.toLocaleString()}`);
}
console.log(`\nTotal bonus seluruh karyawan: Rp${totalBonus.toLocaleString()}`);