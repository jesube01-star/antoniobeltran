const { createApp } = Vue;

createApp({
    data(){
        return{
            playeras:[
                { equipo:'Laptop HP', cantidad:1, precio:14500 }
            ],
            nuevaPlayera:{
                equipo:'',
                cantidad:1,
                precio:0
            }
        }
    },
    methods:{
        agregarPlayera(){
            if(this.nuevaPlayera.equipo !== ''){
                this.playeras.push({ ...this.nuevaPlayera });
                this.nuevaPlayera.equipo = '';
                this.nuevaPlayera.cantidad = 1;
                this.nuevaPlayera.precio = 0;
            }
        },
        eliminar(index){
            this.playeras.splice(index, 1);
        }
    },
    computed:{
        subtotal(){
            return this.playeras.reduce(
                (total, p) => total + (p.cantidad * p.precio), 0
            );
        },
        iva(){
            return (this.subtotal * 0.16).toFixed(2);
        },
        total(){
            return (this.subtotal + parseFloat(this.iva)).toFixed(2);
        },
        totalCantidad(){
            return this.playeras.reduce(
                (total, p) => total + p.cantidad, 0
            );
        }
    }
}).mount('#app');
