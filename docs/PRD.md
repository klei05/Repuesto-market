# PRD · <RepuestoMarket

Documento de requisitos del producto (PRD).
Sprint 1 · Ingeniería inversa y definición del producto.

Campo	Valor
Alumno	kleidy
Proyecto n.º	3 · RepuestoMarket
Sitio de referencia	Mercado Libre Venezuela
Compañero revisor	Yennifer Torres
URL desplegada	Pendiente para el Sprint 5

1. Problema

Las personas que necesitan comprar repuestos para vehículos tienen dificultades para encontrar rápidamente la pieza adecuada entre diferentes opciones y publicaciones. La búsqueda puede tomar mucho tiempo cuando los productos están desorganizados o no cuentan con filtros adecuados. RepuestoMarket busca facilitar la búsqueda y consulta de repuestos mediante un catálogo organizado, un buscador y filtros combinados.

2. Usuarios

* Usuario principal: compradores que necesitan buscar, consultar y comparar repuestos para vehículos. Pueden acceder desde teléfonos móviles o computadoras.
* Usuario secundario: vendedores de repuestos que necesitan registrar y ofrecer sus productos para que los compradores puedan encontrarlos.

3. Objetivo y métrica de éxito

El objetivo de RepuestoMarket es permitir que los compradores encuentren repuestos de forma rápida y organizada.

Métrica de éxito: lograr que un usuario pueda localizar un repuesto utilizando el buscador y los filtros en menos de 30 segundos.

También se busca:

* Mostrar resultados relacionados con las palabras ingresadas.
* Permitir combinar varios filtros.
* Presentar resultados organizados y relevantes.
* Facilitar la consulta de información de cada repuesto.

4. Alcance del MVP

Durante este semestre se desarrollarán las siguientes funcionalidades:

1. Registro de repuestos con nombre, descripción, categoría y características.
2. Listado de repuestos disponibles.
3. Búsqueda por palabras clave.
4. Implementación de un índice invertido para localizar repuestos.
5. Aplicación de filtros combinados, como categoría, precio y disponibilidad.
6. Consulta de detalles de cada repuesto.
7. Ordenamiento de los resultados de búsqueda.

Funcionalidades → carpetas de src/

Funcionalidad	Carpeta
Registro de repuestos	src/listings
Listado de repuestos	src/products
Búsqueda por palabras clave	src/searches
Índice invertido	src/indexes
Filtros combinados	src/filters
Consulta de detalles	src/details
Ordenamiento de resultados	src/sorting

5. Fuera de alcance

Durante este semestre RepuestoMarket no incluirá:

1. Aplicación móvil nativa para Android o iOS.
2. Procesamiento de pagos en línea.
3. Gestión de envíos y entregas a domicilio.
4. Chat en tiempo real entre compradores y vendedores.
5. Integración con servicios externos de facturación.
6. Sistema de recomendaciones mediante inteligencia artificial.

6. Requisitos funcionales

ID	Requisito	Prioridad
RF-01	El sistema debe permitir registrar nuevos repuestos.	Alta
RF-02	El sistema debe mostrar el listado de repuestos disponibles.	Alta
RF-03	El sistema debe permitir buscar repuestos mediante palabras clave.	Alta
RF-04	El sistema debe utilizar un índice invertido para localizar repuestos relacionados con la búsqueda.	Alta
RF-05	El sistema debe permitir aplicar varios filtros simultáneamente.	Alta
RF-06	El sistema debe mostrar los detalles de cada repuesto.	Alta
RF-07	El sistema debe permitir ordenar los resultados de búsqueda.	Media

7. Requisitos no funcionales

1. Diseño responsive: la aplicación debe funcionar en pantallas de 375 px y 1280 px.
2. Accesibilidad: alcanzar una puntuación Lighthouse de al menos 90.
3. Buenas prácticas: alcanzar una puntuación Lighthouse de al menos 90.
4. Confiabilidad: la aplicación debe responder correctamente a las operaciones realizadas.
5. Mantenibilidad: el código debe estar organizado para facilitar futuras modificaciones.
6. Rendimiento: el sistema debe funcionar con 10.000 registros sin congelarse.
7. Usabilidad: la interfaz debe ser sencilla y fácil de utilizar.

8. Modelo de datos

Diagrama entidad-relación

erDiagram
    VENDEDORES ||--o{ REPUESTOS : publica
    CATEGORIAS ||--o{ REPUESTOS : clasifica
    VENDEDORES {
        int id PK
        varchar nombre
        varchar correo UK
        timestamp creado_en
    }
    CATEGORIAS {
        int id PK
        varchar nombre UK
        text descripcion
    }
    REPUESTOS {
        int id PK
        int vendedor_id FK
        int categoria_id FK
        varchar nombre
        text descripcion
        numeric precio
        int existencia
        timestamp creado_en
    }

Tablas de PostgreSQL

Tabla vendedores

Campo	Tipo	Restricción
id	SERIAL	PRIMARY KEY
nombre	VARCHAR(100)	NOT NULL
correo	VARCHAR(150)	UNIQUE, NOT NULL
creado_en	TIMESTAMPTZ	NOT NULL

Tabla categorias

Campo	Tipo	Restricción
id	SERIAL	PRIMARY KEY
nombre	VARCHAR(100)	UNIQUE, NOT NULL
descripcion	TEXT	Opcional

Tabla repuestos

Campo	Tipo	Restricción
id	SERIAL	PRIMARY KEY
vendedor_id	INTEGER	FOREIGN KEY, NOT NULL
categoria_id	INTEGER	FOREIGN KEY, NOT NULL
nombre	VARCHAR(150)	NOT NULL
descripcion	TEXT	Opcional
precio	NUMERIC(10,2)	NOT NULL, mayor o igual a 0
existencia	INTEGER	NOT NULL, mayor o igual a 0
creado_en	TIMESTAMPTZ	NOT NULL

Relaciones:

* Un vendedor puede publicar muchos repuestos.
* Una categoría puede contener muchos repuestos.
* Cada repuesto pertenece a un vendedor y a una categoría.

SQL inicial

CREATE TABLE vendedores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(150) UNIQUE NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE NOT NULL,
    descripcion TEXT
);
CREATE TABLE repuestos (
    id SERIAL PRIMARY KEY,
    vendedor_id INTEGER NOT NULL REFERENCES vendedores(id),
    categoria_id INTEGER NOT NULL REFERENCES categorias(id),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
    existencia INTEGER NOT NULL DEFAULT 0 CHECK (existencia >= 0),
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

9. Reto técnico distintivo

El principal reto técnico de RepuestoMarket será desarrollar un buscador eficiente utilizando un índice invertido que permita localizar repuestos a partir de palabras clave.

El sistema deberá:

* Crear un índice invertido para relacionar palabras con los repuestos donde aparecen.
* Procesar las búsquedas realizadas por los usuarios.
* Combinar varios filtros, como categoría, precio y disponibilidad.
* Ordenar los resultados según su relevancia.
* Mantener actualizado el índice cuando se registren o modifiquen repuestos.

Este reto permitirá mejorar la velocidad y precisión de las búsquedas dentro del marketplace.

10. Riesgos y preguntas abiertas

Riesgos

1. Rendimiento de búsqueda: el índice invertido podría tardar en actualizarse cuando se registren muchos repuestos.
    Mitigación: optimizar las consultas y mantener actualizado el índice.
2. Datos incorrectos: los vendedores podrían registrar información incompleta o equivocada.
    Mitigación: validar los datos antes de guardar cada repuesto.
3. Duplicación de repuestos: podrían registrarse varias veces productos iguales.
    Mitigación: establecer validaciones para detectar posibles duplicados.
4. Seguridad: existe el riesgo de accesos no autorizados a la información.
    Mitigación: implementar controles de acceso y validación de datos.
5. Crecimiento del sistema: el aumento de repuestos podría afectar el rendimiento.
    Mitigación: diseñar una estructura de base de datos que permita optimizar las consultas.

Preguntas abiertas

1. ¿Qué información adicional será necesaria para identificar correctamente cada repuesto?
2. ¿Cómo se verificarán los datos de los vendedores?
3. ¿Qué filtros serán prioritarios para los usuarios?
4. ¿Cómo se manejarán los repuestos que no tengan existencia?
5. ¿Qué estrategia se utilizará para mantener actualizado el índice invertido?
6. ¿Qué medidas de seguridad se aplicarán para proteger la información?

Estas preguntas se revisarán durante el desarrollo del proyecto y podrán actualizarse según las necesidades del sistema.