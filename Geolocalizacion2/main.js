let latitud
let longitud

if(navigator.geolocation) 
{
    navigator.geolocation.getCurrentPosition(

        (posicion)=>{   //Funcion donde se obtiene la posicion
            latitud=posicion.coords.latitude
            longitud=posicion.coords.longitude

            //Creamos el arreglo con las coordenadas
            var coordenadasMap = [latitud, longitud]

            //Obtenemos el mapa, el map es el div y le asignamos la vista con las coordenadas y el zoom
            let map= L.map('map').setView(coordenadasMap,16);

            //Agregamos el tileLayer al mapa
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);


            let marker = L.marker(coordenadasMap).addTo(map);
            marker.bindPopup('<b>Estoy aqui:</b> <br> Mis coordenadas son: ' + latitud + ', ' + longitud).openPopup();

            var polygon = L.polygon([
                [21.154790, -98.382197],
                [21.155188, -98.380273],
                [21.157964, -98.380216],
                [21.157875, -98.382713]

            ]).addTo(map);

        },
        ()=>{}

    )

}
else
{
    alert("El navegador que tiene, no cuenta con geolocalización")
}