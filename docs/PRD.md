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

## 8. Modelo de datos

RepuestoMarket utiliza PostgreSQL para almacenar la información de vendedores, repuestos, categorías e imágenes.

### Diagrama entidad-relación

```mermaid
erDiagram
    SELLERS ||--o{ PRODUCTS : publica
    PRODUCTS ||--o{ PRODUCT_CATEGORIES : pertenece
    CATEGORIES ||--o{ PRODUCT_CATEGORIES : clasifica
    PRODUCTS ||--o{ PRODUCT_IMAGES : tiene

    SELLERS {
        int id PK
        text name
        text email UK
        timestamptz created_at
    }

    CATEGORIES {
        int id PK
        text name UK
        text description
    }

    PRODUCTS {
        int id PK
        int seller_id FK
        text name
        text description
        numeric price
        int stock
        timestamptz created_at
    }

    PRODUCT_CATEGORIES {
        int product_id PK, FK
        int category_id PK, FK
    }

    PRODUCT_IMAGES {
        int id PK
        int product_id FK
        text image_url UK
        timestamptz created_at
    }
```

### Tablas de PostgreSQL

**1. sellers (Vendedores)**

- id: clave primaria.
- name: nombre del vendedor, obligatorio.
- email: correo único y obligatorio.
- created_at: fecha de registro.

**2. categories (Categorías)**

- id: clave primaria.
- name: nombre único y obligatorio.
- description: descripción opcional.

**3. products (Repuestos)**

- id: clave primaria.
- seller_id: clave foránea del vendedor.
- name: nombre obligatorio, entre 2 y 120 caracteres.
- description: descripción obligatoria.
- price: precio mayor que cero.
- stock: existencia igual o mayor que cero.
- created_at: fecha de registro.

**4. product_categories (Relación entre repuestos y categorías)**

- product_id: clave foránea de products.
- category_id: clave foránea de categories.
- Ambas columnas forman una clave primaria compuesta.

Esta tabla permite relacionar muchos repuestos con muchas categorías.

**5. product_images (Imágenes de repuestos)**

- id: clave primaria.
- product_id: clave foránea de products.
- image_url: dirección de imagen única y obligatoria.
- created_at: fecha de registro.

### Relaciones

- Un vendedor puede publicar muchos repuestos.
- Un repuesto puede pertenecer a varias categorías.
- Una categoría puede contener varios repuestos.
- Un repuesto puede tener varias imágenes.

### Restricciones de integridad

La base de datos utiliza claves primarias, claves foráneas, campos obligatorios, valores únicos y restricciones CHECK para mantener la integridad de los datos.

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