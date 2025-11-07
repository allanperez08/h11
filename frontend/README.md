Proyecto de Gestión Benéfica (Hoja de Trabajo 11)

* **Integrantes**
* Perez Ajanel, Allan Eduardo - 1501321
* Sanchez Tasej, Francisco Javier – 2012421
* Salguero Sandoval, Miguel Antonio - 1626923
* Yax Puác, Kevin Miguel - 1529422



Este es un sistema de gestión de proyectos benéficos desarrollado para el curso de Base de Datos II. Utiliza el stack MERN (MongoDB, Express, React, Node.js) y demuestra patrones de diseño NoSQL como Referencias e Incrustación (Embedding).

🛠️ Tecnologías Utilizadas

Backend: Node.js, Express.js, Mongoose

Frontend: React (Vite), Material-UI (MUI), React Router, Axios

Base de Datos: MongoDB

🚀 Cómo Clonar y Ejecutar el Proyecto

Sigue estos pasos para correr el proyecto en tu máquina local.

REQUISITO INDISPENSABLE: MongoDB como Replica Set
Este proyecto utiliza Transacciones ACID de MongoDB (para una lógica de negocio robusta, como la que vimos en la ferretería). Las transacciones solo funcionan si tu instancia de MongoDB se está ejecutando como un "Replica Set".


Iniciar el Replica Set (Solo la primera vez):

Abre mongosh.

Ejecuta: rs.initiate()

Tu prompt cambiará a rs0:PRIMARY>.

Escribe exit.

1. Clonar el Repositorio

git clone <URL_DE_TU_REPOSITORIO_GIT>
cd proyecto-benefico


2. Configurar y Correr el Backend (Terminal 1)

Navega a la carpeta del backend:

cd backend


Instala todas las dependencias listadas en package.json:

npm install


Crea tu propio archivo de entorno .env 

.env



Inicia el servidor del backend:

npm run dev


El servidor estará corriendo en http://localhost:5001.

Deberías ver los mensajes "MongoDB conectado exitosamente" y "Servidor corriendo...".

3. Configurar y Correr el Frontend (Terminal 2)

Abre una segunda terminal en la carpeta raíz del proyecto (proyecto-benefico).

Navega a la carpeta del frontend:

cd frontend


Instala todas las dependencias (React, MUI, etc.):

npm install


Inicia el servidor de desarrollo de Vite:

npm run dev



Ve a la dirección que te indica la Terminal 2 (usualmente http://localhost:5173).

