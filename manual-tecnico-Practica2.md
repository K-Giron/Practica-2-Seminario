# Manual Técnico - Práctica 2
## Aplicación de Recetas de Cocina con Microsoft Azure

---

## 1. Datos de los Estudiantes

| Nombre Completo | Carné |
|---|---|
| Kevin José de la Cruz Girón  | 202010844 |
| Luis Andrés Calvo Arreaga | 201712620 |
| Gabriel Orlando Chinchilla Vásquez  | 201700936 |
| Ana Lucia Fletes Ordóñez | 202010003 |
| Luis Alfredo Vejo Mendoza  | 201212527 |
| Alben Adrian Ramirez Gómez | 201404297 |

---

## 2. Descripción de la Arquitectura

### 2.1 Arquitectura General

La aplicación implementa una **arquitectura híbrida cloud** utilizando servicios de **Microsoft Azure** para la infraestructura principal y **Amazon Web Services (AWS)** para la base de datos, siguiendo un patrón de **microservicios** con balanceador de carga para alta disponibilidad.

![Arquitectura](./Imagenes/Arquitectura.png)

### 2.2 Componentes de la Arquitectura

#### **Frontend (Cliente Web)**
- **Tecnología:** 
- **Hosting:** Azure Blob Storage (Web Estático)
- **Funcionalidades:** 
  - Registro e inicio de sesión de usuarios
  - Exploración de recetas
  - Gestión de favoritos
  - Creación y compartición de recetas
  - Upload de imágenes de perfil

#### **Backend (Servidores de Aplicación)**
- **Servidor 1:** Node.js + Express (Azure VM)
- **Servidor 2:** Node.js + Express (Azure VM)
- **Balanceador:** Azure Load Balancer
- **Funcionalidades:**
  - APIs REST para CRUD de usuarios y recetas
  - Integración con base de datos


#### **Base de Datos**
- **Servicio:** AWS RDS (MySQL)
- **Funcionalidades:**
  - Almacenamiento de usuarios (contraseñas encriptadas)
  - Gestión de recetas
  - Relaciones de favoritos
  - URLs de imágenes

#### **Funciones Serverless**
- **Azure Functions:** 3 funciones principales
- **Azure API Management:** Gateway centralizado
- **Funcionalidades:**
  - Upload seguro de imágenes
  - Procesamiento de recetas
  - Consultas específicas optimizadas

#### **Almacenamiento**
- **Azure Blob Storage:** 
  - Container público para imágenes de perfil
  - Container para hosting de web estática
- **Características:** 
  - Acceso público configurado
  - URLs directas para las imágenes
  - CORS habilitado

### 2.3 Flujo de Datos

1. **Usuario accede** → Azure Blob Storage (Frontend)
2. **Frontend realiza peticiones** → Azure Load Balancer
3. **Load Balancer distribuye** → VM1 (Node.js) o VM2 (Node.js)
4. **Backend consulta** → AWS RDS
5. **Funciones especiales** → Azure Functions → API Management
6. **Upload de imágenes** → Azure Blob Storage

---

## 3. Capturas de Pantalla de los Recursos

### 3.1 Azure Blob Storage Containers

#### Container para Web Estática
![Azure Blob - Web Estática](./images/blob-static-web.png)

*Configuración del container para hosting de la aplicación web estática*

**Configuración:**
- **Nombre del Container:** `$web`
- **Tipo de Acceso:** Público (blob)
- **Características:** Static website habilitado

---

#### Container para Imágenes de Perfil
![Azure Blob - Imágenes de Perfil](./images/blob-profile-images.png)

*Container público para almacenamiento de imágenes de perfil de usuarios*

**Configuración:**
- **Nombre del Container:** `profile-images`
- **Tipo de Acceso:** Público (blob)
- **CORS:** Habilitado para upload desde frontend

---

### 3.2 Instancias de Azure Virtual Machines

#### VM 1 - Servidor Node.js
![Azure VM - Node.js](./images/vm-nodejs.png)

*Máquina virtual con servidor backend Node.js + Express*

**Especificaciones:**
- **Tamaño:** Standard B1s (2 vCPUs, 4 GB RAM)
- **OS:** Ubuntu 20.04 LTS
- **Puertos Abiertos:** 22 (SSH), 80 (HTTP), 3000 (Node.js)
- **IP Pública:** [Dirección IP]

---

#### VM 2 - Servidor Python
![Azure VM - Node.js](./images/vm-nodejs.png)

*Máquina virtual con servidor backend Node.js + Express*

**Especificaciones:**
- **Tamaño:** Standard B1s (2 vCPUs, 4 GB RAM)
- **OS:** Ubuntu 20.04 LTS
- **Puertos Abiertos:** 22 (SSH), 80 (HTTP), 3000 (Node.js)
- **IP Pública:** [Dirección IP]

---

### 3.3 Azure Load Balancer

#### Configuración del Load Balancer
![Azure Load Balancer - Overview](./images/load-balancer-overview.png)

*Vista general del balanceador de carga configurado*

**Configuración:**
- **Tipo:** Público
- **SKU:** Estándar
- **IP Frontend:** [Dirección IP Pública]

---

#### Backend Pools
![Azure Load Balancer - Backend Pools](./images/load-balancer-pools.png)

*Configuración de los pools de backend con las 2 VMs*

**Pools Configurados:**
- **Backend Pool 1:** VM Node.js (puerto 3000)
- **Backend Pool 2:** VM Python (puerto 5000)

---

#### Health Probes
![Azure Load Balancer - Health Probes](./images/load-balancer-probes.png)

*Configuración de health probes para monitoreo de VMs*

**Health Probes:**
- **Protocolo:** HTTP
- **Puerto:** 80
- **Path:** `/health`
- **Intervalo:** 30 segundos

---

### 3.4 Azure Functions

#### Lista de Funciones Creadas
![Azure Functions - Overview](./images/functions-overview.png)

*Vista general de las 3 funciones serverless implementadas*

**Funciones Desarrolladas:**
1. **uploadProfileImage:** Upload de imágenes de perfil a Blob Storage
2. **createRecipe:** Inserción de recetas en la base de datos
3. **getRecipeById:** Consulta específica de receta por ID

---

### 3.5 Azure API Management

#### Vista General de API Management
![API Management - Overview](./images/api-management-overview.png)

*Configuración general del servicio API Management*

**Configuración:**
- **Tier:** Developer
- **Gateway URL:** [https://api-recipes.azure-api.net]
- **Publisher:** [Nombre del Equipo]

---

#### APIs Configuradas
![API Management - APIs](./images/api-management-apis.png)

*Lista de APIs configuradas para las Azure Functions*

**APIs Expuestas:**
1. **Profile API:** `/api/profile/*`
2. **Recipe Management API:** `/api/recipes/*`
3. **Recipe Query API:** `/api/recipe/*`

---

## 4. Conclusiones sobre Azure vs AWS

### 4.1 Experiencia de Desarrollo

Durante el desarrollo de esta aplicación, trabajamos con servicios tanto de **Microsoft Azure** como de **Amazon Web Services (AWS)**, lo que nos permitió realizar una comparación directa entre ambas plataformas cloud.

### 4.2 Diferencias Percibidas

#### **4.2.1 Facilidad de Uso e Interfaz**

**Azure:**
- **Portal más intuitivo:** La interfaz de Azure Portal es más moderna y fácil de navegar
- **Integración con herramientas Microsoft:** Excelente integración con Visual Studio Code y GitHub
- **Documentation:** Documentación clara y ejemplos prácticos
- **Learning curve:** Más accesible para desarrolladores nuevos en cloud

**AWS:**
- **Más opciones de configuración:** Mayor granularidad en configuraciones avanzadas
- **Console más compleja:** Interfaz funcional pero puede ser abrumadora inicialmente
- **Madurez del ecosistema:** Más servicios disponibles y mayor comunidad

#### **4.2.2 Servicios Utilizados**

**Azure Services (Utilizados):**
- **Virtual Machines:** Fácil setup y gestión
- **Load Balancer:** Configuración straightforward
- **Blob Storage:** Excelente para web estática y archivos
- **Functions:** Desarrollo serverless intuitivo
- **API Management:** Gateway robusto con buena interfaz

**AWS Services (Utilizados):**
- **RDS:** Base de datos gestionada muy estable

### 4.3 Recomendaciones

#### **Para Proyectos Académicos:**
- **Azure es preferible** por su interfaz más amigable y mejor experiencia de desarrollo inicial
- **Menos tiempo de setup** para comenzar a desarrollar
- **Mejores free tiers** para estudiantes

#### **Para Proyectos Empresariales:**
- **AWS tiene ventaja** en madurez y cantidad de servicios
- **Mayor flexibilidad** para configuraciones complejas
- **Ecosystem más establecido** para integraciones enterprise

#### **Híbrido (Como en nuestro proyecto):**
- **Funciona bien** usar ambas plataformas según fortalezas
- **Azure para development/hosting**
- **AWS para databases y servicios especializados**

### 4.4 Lecciones Aprendidas

1. **Multi-cloud es viable:** Aunque requiere más gestión, permite aprovechar lo mejor de cada plataforma

2. **Learning curve diferente:** Azure es más accesible inicialmente, AWS requiere más tiempo pero ofrece más control

3. **Costs management:** Ambas plataformas requieren monitoreo constante de costos, especialmente en desarrollo

4. **Integration complexity:** Conectar servicios entre diferentes clouds añade complejidad pero es manejable

5. **Performance:** Ambas plataformas ofrecen performance excelente para aplicaciones web modernas

### 4.5 Conclusión Final

Para este proyecto específico, la **combinación Azure + AWS funcionó bien**. Azure proporcionó una excelente plataforma para hosting, compute y serverless functions, mientras que AWS RDS ofreció una base de datos robusta y confiable.

Si tuviéramos que elegir una sola plataforma para futuros proyectos similares, **elegiríamos Azure** por su mejor developer experience y facilidad de integración, especialmente para equipos que están comenzando con desarrollo cloud.

Sin embargo, reconocemos que **AWS sigue siendo líder** en términos de madurez del ecosistema y cantidad de servicios disponibles, por lo que para proyectos más complejos o enterprise, AWS podría ser la mejor opción.
