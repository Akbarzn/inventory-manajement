<template>
    <div class="transaction-form">
        <form @submit.prevent="submitForm">
            <h2>Pengembalian Barang</h2>

            <div>
                <label for="kode">Kode Transaksi : </label>
                <input type="text" v-model="form.kode" :disabled="true">
            </div>

            <div>
                <label for="nama">Nama Barang : </label>
                <input type="text" v-model="form.namaBarang" :disabled="true">
            </div>

            <div>
                <label for="jumlah">Jumlah Pinjam : </label>
                <input type="number" v-model="form.jumlahPinjam" :disabled="true">
            </div>

            <div>
                <label for="tanggal_pinjam">Tanggal Pinjam : </label>
                <input type="date" v-model="form.tanggalPinjam" id="tanggal_pinjam" :disabled="true">
            </div>

            <div class="button-container">
                <button type="button" @click="cancelForm">Batal</button>
                <button type="submit">Ajukan</button>
            </div>
        </form>
    </div>
</template>

<script>
    export default {
        emits: ['submit', 'cancel'],
        props:{
            transaction:Object,
        },
        data(){
            return{
                form:{
                    id: this.transaction ? this.transaction.id : null,
                    kode: this.transaction ? this.transaction.kode : "",
                    namaBarang: this.transaction ? this.transaction.namaBarang : "",
                    jumlahPinjam: this.transaction ? this.transaction.jumlahPinjam : 0,
                    tanggalPinjam: this.transaction ? this.transaction.tanggalPinjam : "",
                }
            }
        },
        methods:{
            submitForm(){
                this.$emit("submit",{ id: this.form.id })
            },
            cancelForm(){
                this.$emit("cancel")
            }
        },
        watch:{
            transaction(newTransaction){
                if(newTransaction){
                    this.form.id = newTransaction.id
                    this.form.kode = newTransaction.kode
                    this.form.namaBarang = newTransaction.namaBarang
                    this.form.jumlahPinjam = newTransaction.jumlahPinjam
                    this.form.tanggalPinjam = newTransaction.tanggalPinjam
                }
            }
        }
    }
</script>

<style lang="scss" scoped>
form{
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 400px;
    margin: auto;
    background-color: aquamarine;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 0 10 rgba(0,0,0,0.1)
}

h2{
    text-align: center;
    margin-bottom:20px;
}

label{
    margin-top: 10px;
}

input{
    padding: 5px;
    margin-top: 5px;
}

.button-container{
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
}

button{
    background-color: #4caf4c;
    color: white;
    border: none;
    padding: 10px;
    cursor: pointer;
    border-radius: 4px;
}

button:hover {
background-color: #45a049;
}

button[type="button"] {
background-color: #f44336;
}

button[type="button"]:hover {
background-color: #e31b0c;
}

</style>
