import {arrayFotos} from './src/functions/arrayFotos.js';
const datosComunes = {
  frase:'',
  imagenes:arrayFotos(16),
  fechaDia:'07',
  fechaMes:'Marzo',
  fechaYear:'2026',
  religiosa:{
    hora:'18',
    minutos:'00',
    lugar:'Iglesia del Señor de las Maravillas',
    direccion:'Periferico ote., s/n',
    direccionCol:'San José',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/iSZszzePtmTxrUpZA',

  },
  recepcion:{
    hora:'19',
    minutos:'30',
    lugar:'Rinconada Hotel Boutique',
    direccion:'Gral. Baltazar R. Leyva Mancilla, 19',
    direccionCol:'Centro',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/JzN6r6e4QA68ARaa8'
  },
  detalles: [
    {
      titulo: 'Lluvia de Sobres',
      contenido: [
        { tipo: 'texto', texto: 'Tu presencia es el mejor regalo, pero si deseas tener un detalle conmigo, agradeceré sea en efectivo, gracias.' }
        
      ]
    },
    {
      titulo: 'Código de Vestimenta',
      contenido: [
        { tipo: 'texto', texto: 'FORMAL' },
        {tipo:'texto', texto:'El color rosa se reserva para la quinceañera.'},
        
        
      ]
    },
    
  ],
  timeLine:{
    settings:{
      bgColor:'#fff',
      color:'#000',
      lineColor:'#000',
    },
    protocol:[
      {
        id:1,
        time:' 18:00 Hrs.', 
        name:'Ceremonia Religiosa',
        icon:'iglesia',
      },

      {
        id:2,
        time:'19:30 Hrs.',
        name:'Recepción',
        icon:'recepcion',
      },
      {
        id:3,
        time:'21:00 Hrs.',
        name:'Protocolo',
        icon:'brindis'
      },
      {
        id:4,
        time:'22:00 Hrs.',
        name:'Cena',
        icon:'comida'
      },
      
      {
        id:5,
        time:'23:00 Hrs.',
        name:"Baile",
        icon:'musica',
      },
    ]
  },
  hoteles:[ //PENDIENTE
    {
      nombre:'Rinconada Hotel Boutique',
      direccion:'Leyva Mancilla, 19',
      direccion_colonia:'Centro, Iguala de la Independencia',
      telefono:'7333332158',
      tiempo:'En el Evento',
      precio:'Desde $1,290 MXN por noche',
      rating:'4.6',
      ubicacion:'https://maps.app.goo.gl/RzQVUAiqc4aApFmD7'
    },

  ]

}

const tipoevento={
  
  boda:{
    type:'boda',
    nombreNovia:'katia',
    nombreNovio:'pepe',
    padresNovia:{
      papa:'Marin Sanmartin',
      mama:'Clara Ascencio'
    },
    padresNovio:{
      papa:'José Sánchez',
      mama:'Yolanda Soto',
    },
    padrinos:{
      padrino:'Carmelo Rebolledo',
      madrina:'Yazmin Ascencio',
    },
    confirmacion: [
      {
        id: 'novio',
        label: 'Confirmar con el Novio',
        telefono: '7331585936',
        icono:'novio'
      },
      {
        id: 'novia',
        label: 'Confirmar con la Novia',
        telefono: '7331533106',
        icono:'novia'
      }
    ]
  },
  
  bautizo:{
    type:'bautizo',
    nombre:'',
    padres:{
      papa:'',
      mama:''
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion: [
      {
        id: 'general',
        label: 'Confirmar asistencia',
        telefono: '3312345678',
        icono:''
      }
    ]
  },
  
  xv:{
    type:'xv',
    nombre:'Hanna Kailan',
    padres:{
      papa:'Miguel Angel Marín Duarte',
      mama:'Eva Lilia Tenorio Cruz'
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion: [
      {
        id: 'general',
        label: 'Confirmar',
        telefono: '7331911765',
        icono:''
      },
    ]
  }
}

const getData = (type)=>{
  return {...datosComunes, ...tipoevento[type]}
}

export default getData

