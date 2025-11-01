
/*
Este fragmento renderiza un componente HTML dentro de una página web
 */

/*
const root = ReactDOM.createRoot(document.getElementById("root")); // Busca un elemento HTML con el id = "root" y crea un root de react dentro de ese elemento
root.render(
    <h1>Bienvenido</h1> // Renderiza el elemento <h1> con el texto dentro del contenedor root
);

 */

function BBCanvas() {
    const [svrStatus, setSvrStatus] = React.useState({loadingState: 'Loading Canvas...'});
        const comunicationWS = React.useRef(null);
        const myp5 = React.useRef(null);
        const sketch = function (p) {
            let x = 100;
            let y = 100;
            p.setup = function () {
                p.createCanvas(700, 410);
            }
            p.draw = function () {
                if (p.mouseIsPressed === true) {
                    p.fill(0, 0, 0);
                    p.ellipse(p.mouseX, p.mouseY, 20, 20);
                    comunicationWS.current.send(p.mouseX,p.mouseY);
                }
                if (p.mouseIsPressed === false) {
                    p.fill(255, 255, 255);
                }
            }
        };
        React.useEffect(() => {
            myp5.current = new p5(sketch, 'container');
            setSvrStatus({loadingState: 'Canvas Loaded'});
            comunicationWS.current = new WSBBChannel(BBServiceURL(),
                (msg) => {
                    var obj = JSON.parse(msg);
                    console.log("On func call back ", msg);
                    drawPoint(obj.x, obj.y);
                });
            return () => {
                console.log('Clossing connection ...')
                comunicationWS.current.close();
            };
        }, []);
        function drawPoint(x, y) {
        myp5.current.ellipse(x, y, 20, 20);
    }
    return(
        <div>
            <h4>Drawing status: {svrStatus.loadingState}</h4>
        </div>);
}


function Editor({ name }) {
    return (
        <div>
            <h1>Hello, {name}</h1>
            <hr />
            <div id="toolstatus"></div>
            <hr />
            <div id="container"></div>
            <BBCanvas />
            <hr />
            <div id="info"></div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Editor name="Nicolas" />);

/*
En BBService, se modifica para desplegar en AWS, si se deja localhost solo funciona en mi pc1
 */

// 1. Función para obtener la URL del websocket
function BBServiceURL() {
    var host = window.location.host;
    console.log("Host: " + host);

    // Por defecto asumimos que estamos en el servidor -> usar WSS (seguro)
    var url = 'wss://' + host + '/bbService';

    // Si estamos trabajando local, usamos WS (no seguro)
    if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
        url = 'ws://' + host + '/bbService';
    }

    console.log("URL Calculada: " + url);
    return url;
}


// 2. Clase para manejar la conexión WebSocket
class WSBBChannel {
    constructor(URL, callback) {
        this.URL = URL;
        this.wsocket = new WebSocket(URL);
        this.wsocket.onopen = (evt) => this.onOpen(evt);
        this.wsocket.onmessage = (evt) => this.onMessage(evt);
        this.wsocket.onerror = (evt) => this.onError(evt);
        this.receivef = callback;
    }

    onOpen(evt) {
        console.log("In onOpen", evt);
    }

    onMessage(evt) {
        console.log("In onMessage", evt);
        if (evt.data != "Connection established.") {
            this.receivef(evt.data);
        }
    }

    onError(evt) {
        console.error("In onError", evt);
    }

    send(x, y) {
        let msg = '{ "x": ' + (x) + ', "y": ' + (y) + "}";
        console.log("sending: ", msg);
        this.wsocket.send(msg);
    }
}

