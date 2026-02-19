const process = require('node:process');
const tambah = (a,b)=>{
    return a+b
}

if(tambah(6,3) === 5){
    console.log("Test berhasil");
    process.exit(0);
}else{
    console.log('Test gagal');
    process.exit(1);
}