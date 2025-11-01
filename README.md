# Arquitecturas de Software (ARSW) - Laboratorio #7

## Spring.io, Websockets, ReactJs-18, P5.js, AWS: buenas prácticas de Diseño


#### Nicolás Toro

[![Java](https://img.shields.io/badge/Java-17%2B-blue.svg)](https://www.oracle.com/java/)
[![Maven](https://img.shields.io/badge/Maven-Build-brightgreen.svg)](https://maven.apache.org/)

---

Vamos ahora a construir una aplicación interactiva en tiempo real usando una
buena estrategia de diseño. Para esto vamos a construir una aplicación que
permite dibujar de manera colaborativa en tiempo real.

La aplicación soporta múltiples clientes. La comunicación es en tiempo real.

## Arquitectura

Queremos construir una aplicación web con comunicación bidirectional entre el
cliente y el servidor. Los clientes inician su dibujo y se puede diferenciar su trazo
del trazo de los clientes remotos.

La arquitectura usará ReactJs del lado del cliente y Spring.io del lado del servidor.
En el taller le mostraremos cómo construir una arquitectura escalable y entendible
usando estos elementos.

![img](img/arquitectura.png)

## Vamos ahora a construir nuestro ejemplo.

### Cree la estructura básica del proyecto.

Como siempre debemos partir de una aplicación java básica construida con Maven
a la que le agregamos la dependencia web de Spring Boot.

Para crear su ambiente de trabajo vamos a utilizar un controlador simple de Spring
que nos garantice que suba el servidor web y que empiece a servir código
estático. Para esto, debe:

1. Crear una aplicación java básica usando maven.

Para la creación del proyecto se utilizó [Spring Initializr](https://start.spring.io/) utilizando Maven, Java, Spring Boot 3.5.7
y en group se puso: edu.eci.arsw
en Artifact se pone el título de la entrega. Se descarga y se ubica adecuadamente.

2. Actualizar el pom para utilizar la configuración web-MVC de Spring Boot.
   Incluya lo siguiente en su pom.

![img](img/pom.png)

**NOTA:** Si en la sección de parent del pom.xml ya se define la versión, no es necesario especificarla en las dependencias.
Abrir la carpeta específica del proyecto, ninguna carpeta padre debe ser abierta en IntelliJ.

3. Cree la siguiente clase que iniciará el servidor de aplicaciones de Spring.

Se creó el starter adecuadamente.

4. Cree un controlador Web que le permitirá cargar la configuración mínima
   Web-MVC

Se crea el controlador REST(Revisar el código de DrawingServiceController)

5. Cree un index html en la siguiente localización: /src/main/resources/static

![img](img/indexHTML.png)

6. Corra la clase que acabamos de crear y su servidor debe iniciar la ejecución

7. Verifique que se esté ejecutando accediendo a:

![img](img/localhostStatus.png)

8. Verifique que el servidor esté entregando elementos estáticos web entrando a:

**NOTA:** Crear la carpeta static y meter el index ahí.

![img](img/localhostIndexHTML.png)

Nota: Spring una vez arranca los servicios Web empieza a servir recursos
estáticos web que se encuentran en:

* /META-INF/resources/
* /resources/
* /static/
* /public/

Nota 2: Usted puede cambiar estos componentes estáticos de manera dinámica y
el servidor los actualizará sin necesidad de reiniciarlos.

### Ahora construimos el cliente Web

El index.html sería. Solo contiene un elemento “div” con identificador root. A Partir
de este elemento construiremos la aplicación. Observe que esta página se encarga
de cargar las librerías necesarias y el único script dónde estarán nuestros
componentes. Observe que solo usaremos un elemento JSX, es decir no usaremos
archivos Js y JSX, esto facilita la depuración y el mantenimiento.

## Construyamos el componente ReactJS paso a paso.

### Primero construimos una versión simple

En le archivo js/bbComponents.jsx escriba:

````bash
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
<h1>Bienvenido</h1>
);

````
**NOTA:** Aquí se renderiza un componente HTML (lo muestra en pantalla).
Se añade el código dado (revisar en src/main/resources/static/js/bbComponents.jsx) 

**NOTA 2:** Es necesario ingresar el script en el index.html.

Este componente ya crea una primera versión de la aplicación

### Ahora extendamos una poco y iremos los elementos principales de la interfaz gráfica

Este elemento ya instancia un componente y muestra las partes principales de la
aplicación. Observe que desde aquí es que estructuramos la pagina es decir si
deseamos cambiar la interfaz cambiaremos los componentes y no las páginas.

### Ahora creemos un componente para representar el canvas del tablero

Copie este código en el mismo archivo de sus componentes.

Se visualiza el tablero y el editor hecho anteriormente (revisar bbComponents.jsx)

### Ahora vamos a modificarlo para poder interactuar con el servidor usando websockets.

Construyamos una función y clase que nos servirán para manejar la conexión.

Note que estas clases son clases y funciones estándar de Js.

(Se inserta el código dado)

Modifiquemos el componente BBCanvas para utilizar este web socket

(Se modifica BBCanvas)

## Antes de ejecutar vamos a crear los componentes del servidor

### Primero el Endpoint

Se agregó el código necesario en el endpoint (Revisar el endpoint)

**NOTA:** Se tuvo que agregar otra dependencia al pom, revisar jakarta.

### Luego el configurador

Se agregó el código necesario (Revisar el configurator)

**NOTA:** Se pone en comentarios todo el test porque necesita un contenedor y no lo vamos a usar por el momento. 

## Prueba

![img](img/prueba.png)

---

## ¿Podemos subirlo a AWS?

Para subirlo a AWS siga los siguientes pasos

### Modifique el POM para copiar las dependencias:

````bash
<!-- build configuration -->
<build>
<plugins>
<plugin>
<groupId>org.apache.maven.plugins</groupId>
<artifactId>maven-dependency-plugin</artifactId>
<version>3.6.0</version>
<executions>
<execution>
<id>copy-dependencies</id>
<phase>package</phase>
<goals><goal>copy-dependencies</goal></goals>
</execution>
</executions>
</plugin>
</plugins>
</build>
````

### Corra su aplicación desde la línea de comandos

Este es el comando que debe usar para correr su proyecto en linux/MACOS

```` bash
java -cp target/classes:target/dependency/*
co.edu.escuelaing.interactiveblackboard.BBAppStarter
````

Este es el comando que debe usar para correr su proyecto en Windows

````bash
java -cp target/classes;target/dependency/*
co.edu.escuelaing.interactiveblackboard.BBAppStarter
````

**NOTA:** Se hace mvn package para que funcione.

### Prepare su aplicación para correr en un servidor desconocido

Calcule la dirección del servicio y utilice wss (Protocolo seguro) en cambio de ws
(Protocolo no seguro). Utilice esto solo si el protocolo del servidor será seguro.

