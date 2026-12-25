Aquí tienes la especificación consolidada de Lawlet, incorporando el diagnóstico inicial, el sistema Premium bloqueable desde arquitectura y el botón de donación mediante PayPal.



\# LAWLET — ESPECIFICACIÓN GENERAL DEL PROYECTO



\## Objetivo



Desarrollar \*\*Lawlet\*\*, un asistente legal orientado principalmente a la creación, administración y edición de escritos jurídicos.



Lawlet debe funcionar inicialmente como aplicación web y posteriormente utilizar exactamente la misma base de interfaz y lógica para distribuirse como aplicación instalable para Windows mediante \*\*Tauri\*\*.



La arquitectura debe ser completamente modular.



Las tecnologías concretas podrán cambiar durante el desarrollo. La lógica del dominio, las entidades, las relaciones y las reglas de funcionamiento deben permanecer independientes del framework utilizado.



\## Principios obligatorios de arquitectura



\* Separar completamente la lógica de Lawlet de la plataforma donde se ejecuta.

\* Mantener una misma interfaz para Web y Tauri.

\* No colocar lógica de negocio directamente dentro de componentes visuales.

\* Cada módulo debe poder reemplazarse sin afectar al resto del programa.

\* Cada característica debe tener un identificador propio.

\* Toda característica debe poder habilitarse o bloquearse individualmente.

\* El bloqueo debe funcionar tanto en interfaz como en lógica interna.

\* El sistema Premium debe contemplarse desde el inicio aunque inicialmente todas las funciones estén desbloqueadas.

\* Nunca depender exclusivamente de ocultar botones para bloquear una función.

\* Toda operación sensible debe verificar permisos antes de ejecutarse.

\* Los datos jurídicos deben estructurarse mediante entidades relacionadas y no almacenarse como grandes bloques de información sin estructura.

\* Los documentos jurídicos deben soportar variables vivas.

\* Los documentos definitivamente presentados deben poder congelar sus variables para conservar históricamente su contenido.



\---



\# ARQUITECTURA GENERAL



```text

Lawlet

│

├── Applications

│   ├── Web

│   └── Desktop

│       └── Tauri

│

├── Lawlet Core

│

├── Legal Domain

│

├── Editor

│

├── Variable Engine

│

├── Autocomplete Engine

│

├── Templates

│

├── Documents

│

├── Clients

│

├── Lawyers

│

├── Cases

│

├── Legal Files / Expedientes

│

├── Intake

│

├── Legal Library

│

├── Document Manager

│

├── History

│

├── Search

│

├── Persistence

│

├── Platform

│

├── Feature Access

│

├── Premium

│

├── Donations

│

├── Backup

│

├── Import / Export

│

├── Security

│

├── Settings

│

└── UI

```



\# PLATAFORMAS



```text

Applications

│

├── Web

│   ├── Web bootstrap

│   ├── Browser storage adapter

│   ├── IndexedDB

│   ├── Browser file handling

│   └── Web export

│

└── Desktop

&#x20;   ├── Tauri

&#x20;   ├── Rust

&#x20;   ├── SQLite

&#x20;   ├── Windows filesystem

&#x20;   ├── Native dialogs

&#x20;   ├── Native file handling

&#x20;   ├── PDF integration

&#x20;   ├── Windows installer

&#x20;   ├── Application updates

&#x20;   └── Native integrations

```



La aplicación web y la aplicación Tauri deben utilizar el mismo frontend y el mismo Lawlet Core.



Tauri debe considerarse una capa de plataforma y no el lugar donde residirá la lógica principal de Lawlet.



\---



\# SISTEMA DE ACCESO A FUNCIONES



Esta arquitectura es obligatoria desde el inicio.



Todas las funcionalidades de Lawlet deben registrarse dentro de un sistema central de capacidades.



```text

Feature Access

│

├── Feature Registry

│

├── Feature Keys

│

├── Feature Guard

│

├── Entitlements

│

├── Plans

│

├── Licenses

│

├── Feature Status

│

├── UI Guards

│

├── Command Guards

│

├── Route Guards

│

└── Feature Dependencies

```



Cada funcionalidad debe tener una clave única.



Ejemplos:



```text

editor.basic

editor.templates

editor.variables

editor.autocomplete



clients.create

clients.edit

clients.history



cases.create

cases.analysis

cases.history



files.create

files.attachments



library.pdf

library.search



export.pdf

export.docx



backup.manual

backup.automatic

```



Una característica podrá encontrarse en estados como:



```text

enabled

disabled

premium

experimental

hidden

```



Ejemplo conceptual:



```text

Feature

├── key: export.docx

├── enabled: true

├── premium: true

├── plan: pro

└── dependencies

```



El bloqueo debe aplicarse simultáneamente en:



```text

Interfaz

&#x20;   +

Servicio

&#x20;   +

Comando

&#x20;   +

Operación

```



Por ejemplo, bloquear `export.docx` debe impedir:



\* mostrar o habilitar el botón;

\* llamar directamente al servicio;

\* ejecutar la operación desde Tauri;

\* utilizar indirectamente esa función desde otro módulo.



No se debe diseñar el sistema Premium posteriormente encima de funcionalidades ya creadas.



Toda nueva funcionalidad de Lawlet debe registrarse automáticamente dentro de `Feature Registry`.



\---



\# PREMIUM



```text

Premium

│

├── Plans

│   ├── Free

│   ├── Pro

│   └── Future Plans

│

├── Entitlements

├── License

├── License Validation

├── Device Registration

├── Feature Assignment

├── Feature Limits

├── Subscription Status

├── Grace Period

└── Offline Validation

```



Inicialmente el sistema puede operar sin venta de licencias.



La arquitectura debe quedar preparada para posteriormente decidir qué característica pertenece al plan gratuito o Premium.



Ejemplo:



```text

Free

├── editor.basic

├── clients.basic

└── cases.basic



Pro

├── templates.unlimited

├── export.docx

├── backup.automatic

├── variables.advanced

└── legal\_library.advanced

```



La asignación definitiva de funciones Premium todavía no debe estar codificada permanentemente.



Debe poder configurarse.



\---



\# DONACIONES



Lawlet debe contener desde el inicio un mecanismo independiente de donación para apoyar al desarrollador.



```text

Donations

│

├── Donation Button

├── PayPal Provider

├── Donation URL

├── Open External Payment Page

├── Donation Configuration

└── Future Donation Providers

```



Debe existir en la interfaz un botón visible:



```text

Apoyar el desarrollo

```



o equivalente.



El botón utilizará \*\*PayPal\*\*.



La donación:



\* no equivale a una licencia Premium;

\* no desbloquea funciones automáticamente;

\* no debe mezclarse con el sistema de licencias;

\* debe tratarse como un módulo independiente;

\* debe permitir cambiar posteriormente la URL o método de PayPal sin modificar la interfaz principal.



La arquitectura debe permitir agregar posteriormente otros proveedores.



\---



\# ABOGADOS



```text

Lawyers

│

├── Lawyer Profile

│

│   ├── Full name

│   ├── Professional license

│   ├── Law firm

│   ├── RFC

│   ├── Email

│   ├── Phone

│   └── Additional information

│

├── Specializations

│   ├── Legal areas

│   └── Multiple specialties

│

├── Principal Lawyer

│

├── Related Clients

├── Related Cases

├── Related Legal Files

└── Lawyer History

```



Lawlet debe aceptar múltiples abogados.



El primer abogado registrado se establece automáticamente como:



```text

Abogado principal

```



Posteriormente se pueden registrar otros abogados.



Un abogado puede especializarse en una o varias materias.



Un abogado puede participar en múltiples casos.



Un mismo caso puede posteriormente involucrar más de un abogado.



Cuando Lawlet se encuentre trabajando dentro del contexto de un abogado determinado, la interfaz debe poder mostrar los clientes, casos y expedientes relacionados con ese abogado.



\---



\# CLIENTES



```text

Clients

│

├── Client Profile

│   ├── Full name

│   ├── Email

│   ├── Phone

│   └── Additional information

│

├── Related Lawyers

├── Related Cases

├── Related Legal Files

├── Documents

└── Client History

```



Un cliente puede tener:



```text

Cliente

├── Caso A

├── Caso B

├── Caso C

└── Caso N

```



No debe existir la limitación:



```text

1 cliente = 1 caso

```



Un cliente puede mantener múltiples asuntos jurídicos completamente independientes.



\---



\# CASOS



El concepto `Caso` representa el asunto jurídico del cliente.



Puede existir aunque todavía no exista:



\* juicio;

\* procedimiento;

\* autoridad;

\* número de expediente.



Ejemplo:



```text

Cliente

└── Caso

&#x20;   ├── Consulta

&#x20;   ├── Análisis

&#x20;   ├── Documentos

&#x20;   ├── Escritos

&#x20;   └── eventualmente

&#x20;       └── Expediente

```



Estructura:



```text

Cases

│

├── New Case

│

├── Client Relations

├── Lawyer Relations

│

├── Initial Context

├── Legal Area

├── Competent Matter

├── Initial Situation

├── Status

├── Opening Date

├── Notes

│

├── Documents

├── Legal Documents

├── Legal Files

├── Local Variables

└── History

```



El abogado puede crear tantos casos como necesite.



Los casos pueden relacionarse con expedientes pertenecientes al cliente.



\---



\# DIAGNÓSTICO



`Diagnóstico` no debe tratarse como un módulo jurídico independiente.



Es un \*\*concepto perteneciente exclusivamente al primer contacto con el cliente\*\*.



Su finalidad es registrar cómo llega inicialmente el asunto.



```text

Primer contacto

│

├── Cliente

├── Medios de contacto

├── Contexto inicial

├── Materia probable

│

└── Diagnóstico inicial

&#x20;   ├── Sin procedimiento iniciado

&#x20;   ├── Procedimiento por iniciar

&#x20;   ├── Procedimiento ya iniciado

&#x20;   ├── Juicio existente

&#x20;   ├── Problema administrativo

&#x20;   ├── Consulta preventiva

&#x20;   └── Otro estado inicial

```



El diagnóstico:



\* solamente corresponde al momento inicial;

\* forma parte del registro histórico;

\* no debe reemplazarse constantemente con el estado actual del caso;

\* debe conservar cómo llegó originalmente el cliente.



Después del primer contacto, lo que cambia será:



```text

Estado del caso

Etapa

Situación jurídica

Historial

```



Ejemplo:



```text

Diagnóstico inicial:

"No existe juicio."



↓



Dos meses después



Estado actual:

"Juicio iniciado."

```



El diagnóstico inicial debe continuar indicando:



```text

No existía juicio al momento de la consulta.

```



Esto permite conservar la evolución real del asunto.



\---



\# INTAKE — PRIMER CONTACTO



```text

Intake

│

├── Existing Client

├── New Client

│

├── Contact Information

├── Initial Context

├── Initial Legal Area

├── Initial Diagnosis

├── Lawyer Assignment

├── Initial Documents

├── Initial Notes

│

└── Create Case

```



El Intake representa el proceso de primera captura.



Puede finalizar generando:



```text

Cliente

&#x20;   +

Caso

&#x20;   +

Diagnóstico inicial

```



\---



\# EXPEDIENTES



`Expediente` y `Caso` son conceptos diferentes.



```text

Legal Files

│

├── File Number

├── Related Case

├── Related Client

├── Related Lawyers

│

├── Authority

├── Court

├── Legal Area

├── Procedure Type

├── Current Stage

├── Current Status

│

├── Parties

├── Important Dates

│

├── Documents

├── Legal Documents

├── Attachments

├── Local Variables

└── History

```



Un caso puede tener cero, uno o varios expedientes.



Ejemplo:



```text

Caso

│

├── Expediente administrativo

│

├── Expediente judicial

│

└── Expediente de amparo

```



La arquitectura debe admitirlo aunque inicialmente la interfaz pueda utilizar una estructura más sencilla.



\---



\# RELACIONES PRINCIPALES



No utilizar jerarquías rígidas como:



```text

Abogado

└── Cliente

&#x20;   └── Expediente

```



Debe trabajarse mediante relaciones.



```text

Abogado ─────────┐

&#x20;                │

Cliente ─────────┼── Caso

&#x20;                │

Otro cliente ────┘

&#x20;                    │

&#x20;                    ├── Expediente

&#x20;                    ├── Escritos

&#x20;                    ├── Documentos

&#x20;                    └── Historial

```



Debe permitirse:



```text

Abogado → muchos casos



Cliente → muchos casos



Caso → uno o varios clientes



Caso → uno o varios abogados



Caso → cero o varios expedientes



Expediente → muchos escritos



Expediente → muchos documentos

```



\---



\# EDITOR



Lawlet inicia principalmente como un editor jurídico.



```text

Editor

│

├── New Document

├── Open Document

├── Save

├── Auto Save

├── Duplicate

├── Rename

├── Delete

│

├── Undo

├── Redo

│

├── Formatting

│   ├── Bold

│   ├── Italic

│   ├── Underline

│   ├── Alignment

│   ├── Font

│   ├── Size

│   ├── Paragraph

│   ├── Indentation

│   ├── Lists

│   ├── Tables

│   └── Page breaks

│

├── Variables

├── Autocomplete

├── Templates

├── Legal Sections

├── Search

├── Version History

└── Export

```



\---



\# SECCIONES JURÍDICAS



Lawlet permitirá dividir un escrito mediante categorías jurídicas.



Categorías iniciales:



```text

Legal Sections

│

├── Proemio

├── Antecedentes

├── Hechos

├── Derecho

├── Peticiones

├── Firma final

└── Anexos

```



Estas categorías no son rígidas.



El usuario puede:



\* crear;

\* editar;

\* eliminar;

\* ordenar;

\* ocultar;

\* mostrar;



categorías propias.



Ejemplo:



```text

Proemio

Hechos

Pruebas

Conceptos de violación

Suspensión

Peticiones

Firma

```



\---



\# VARIABLES



Las variables constituyen una característica central de Lawlet.



```text

Variable Engine

│

├── Global Variables

├── Local Variables

├── Variable Categories

├── Triggers

├── Variable Resolver

├── References

├── Index

└── Validation

```



\## Variables globales



Funcionan en todo Lawlet.



Pueden utilizarse dentro de:



\* editor;

\* plantillas;

\* formularios;

\* escritos;

\* campos compatibles.



Ejemplo:



```text

@abogado

@cedula

@telefono

@correo

```



\## Variables locales



Funcionan dentro del contexto correspondiente al caso o expediente.



Ejemplos:



```text

cliente

número de expediente

autoridad

juzgado

domicilio procesal

medios de pago

```



\---



\# CATEGORÍAS DE VARIABLES



El usuario debe poder crear categorías ilimitadas.



Ejemplo:



```text

Variables

│

├── General

│   └── trigger: @

│

├── Contacto

│   └── trigger: !

│

├── Medios de pago

│   └── trigger: @!

│

└── Personalizada

&#x20;   └── trigger definido por usuario

```



Cada categoría tendrá:



```text

id

nombre

trigger

alcance

descripción

variables

```



\---



\# TRIGGERS



El usuario puede configurar caracteres reservados.



Debe admitirse:



```text

@

!

$

\#

%

```



También combinaciones de dos caracteres:



```text

@@

@!

@$

!@

!!

$@

\##

```



Dos símbolos significa exactamente:



```text

carácter + carácter

```



No necesariamente dos caracteres iguales.



Cada trigger debe ser único.



El sistema debe detectar conflictos antes de permitir guardarlo.



\---



\# AUTOCOMPLETADO



Ejemplo:



Categoría:



```text

Medios de pago

```



Trigger:



```text

@!

```



Variable:



```text

Título:

CLABE BBVA



Valor:

012345678901234567

```



Cuando el usuario escriba:



```text

@!

```



debe aparecer inmediatamente un panel contextual.



```text

┌──────────────────────────────┐

│ Buscar variable...           │

├──────────────────────────────┤

│ CLABE BBVA                   │

│ 012345678901234567           │

│                              │

│ CLABE Santander              │

│ 987654321098765432           │

└──────────────────────────────┘

```



Máximo:



```text

5 resultados

```



El buscador debe consultar simultáneamente:



```text

Título

\+

Valor

```



Debe aceptar:



\* coincidencias exactas;

\* coincidencias parciales;

\* coincidencias por comienzo;

\* coincidencias internas;

\* búsqueda por título;

\* búsqueda por valor.



Mientras más caracteres escriba el usuario, mayor debe ser la precisión.



Ejemplo:



```text

@!BB

```



debe favorecer:



```text

CLABE BBVA

```



También:



```text

@!567

```



debe poder encontrar:



```text

012345678901234567

```



La parte coincidente debe mostrarse subrayada.



Ejemplo:



```text

CLABE BBVA

&#x20;     ────

```



Los textos demasiado largos deben truncarse utilizando:



```text

...

```



Debe soportar:



```text

↑

↓

Enter

Escape

```



Enter inserta la variable seleccionada.



\---



\# REFERENCIAS VIVAS



No insertar simplemente el valor de una variable como texto común.



Una variable debe conservar internamente su referencia.



Ejemplo:



```text

Variable

├── ID: var\_102

├── Title: CLABE BBVA

├── Value: 012345678901234567

├── Category: medios\_pago

└── Scope: global

```



Internamente:



```text

Realice el depósito en {{var\_102}}

```



Visualmente:



```text

Realice el depósito en 012345678901234567

```



Si la variable cambia:



```text

012345678901234567

```



por:



```text

111122223333444455

```



las referencias activas pueden mostrar automáticamente el nuevo valor.



\---



\# DOCUMENTOS CONGELADOS



Debe existir diferencia entre:



```text

Documento editable

```



y:



```text

Documento definitivo

```



Los documentos editables pueden utilizar variables vivas.



Cuando un escrito sea:



```text

Presentado

Firmado

Exportado definitivamente

Archivado como versión definitiva

```



Lawlet debe poder generar un snapshot.



Ejemplo:



```text

Documento vivo

&#x20;     │

&#x20;     ▼

Resolver variables

&#x20;     │

&#x20;     ▼

Snapshot

&#x20;     │

&#x20;     ▼

Documento histórico inmutable

```



Cambiar posteriormente una variable no debe alterar el contenido histórico de un escrito ya presentado.



\---



\# PLANTILLAS



```text

Templates

│

├── Create

├── Edit

├── Delete

├── Duplicate

├── Categories

├── Search

├── Favorites

├── Variables

├── Legal Sections

├── Preview

└── Create Document From Template

```



Las plantillas pueden contener variables.



Ejemplo:



```text

C. JUEZ {{juzgado}}



PRESENTE



{{abogado}}, promoviendo en representación de {{cliente}}...

```



Las variables deben mantenerse como referencias.



\---



\# ESCRITOS



```text

Legal Documents

│

├── ID

├── Title

├── Content

├── Client

├── Case

├── Legal File

├── Lawyer

├── Template

├── Variables

├── Status

├── Creation Date

├── Modification Date

├── Versions

└── Attachments

```



Estados posibles:



```text

Borrador

En revisión

Finalizado

Presentado

Archivado

```



\---



\# HISTORIAL



Todo caso y expediente debe poder construir una línea temporal.



```text

History

│

├── Client History

├── Case History

├── Legal File History

├── Document History

│

├── Event

│   ├── Date

│   ├── Type

│   ├── Description

│   ├── Related User

│   └── Related Object

│

└── Timeline

```



Ejemplos:



```text

Cliente registrado



Caso abierto



Primer diagnóstico realizado



Demanda redactada



Demanda presentada



Expediente 123/2026 registrado



Acuerdo recibido



Audiencia programada

```



\---



\# GESTOR DOCUMENTAL



```text

Document Manager

│

├── Upload

├── Download

├── Rename

├── Delete

├── Move

│

├── File Types

│   ├── PDF

│   ├── DOCX

│   ├── Images

│   └── Other

│

├── Metadata

├── Tags

├── Categories

├── Preview

├── Case Relation

├── Legal File Relation

└── Search

```



El usuario podrá agregar PDFs y otros documentos relacionados con cada expediente.



\---



\# BIBLIOTECA JURÍDICA



Debe existir una carpeta o módulo dedicado a consulta jurídica rápida.



```text

Legal Library

│

├── Laws

├── Codes

├── Regulations

├── Constitutions

├── Jurisprudence

└── Other Resources

```



Funciones:



```text

Add PDF

Remove

Rename

Categorize

Search

Open

Preview

Favorites

```



Clasificaciones posibles:



```text

Federal

Estatal

Municipal

Materia

Tipo de norma

Personalizada

```



Debe poder abrirse directamente desde el editor.



\---



\# BUSCADOR GLOBAL



```text

Global Search

│

├── Lawyers

├── Clients

├── Cases

├── Legal Files

├── Documents

├── Templates

├── Variables

├── Attachments

└── Legal Library

```



Debe existir una interfaz común de búsqueda aunque internamente cada módulo utilice su propio índice.



\---



\# PERSISTENCIA



La lógica de Lawlet nunca debe llamar directamente a SQLite o IndexedDB.



Debe existir una capa intermedia.



```text

Persistence

│

├── Repository Interfaces

│

├── SQLite Adapter

│

├── IndexedDB Adapter

│

└── FileSystem Adapter

```



Ejemplos:



```text

LawyerRepository



ClientRepository



CaseRepository



LegalFileRepository



DocumentRepository



TemplateRepository



VariableRepository

```



Lawlet Core utiliza:



```text

ClientRepository

```



y no:



```text

SQLiteClientRepository

```



directamente.



Esto permitirá ejecutar la misma lógica en web y Windows.



\---



\# ENTIDADES PRINCIPALES



```text

Database

│

├── Lawyer

├── LawyerSpecialization

├── Client

├── Case

├── CaseClient

├── CaseLawyer

├── LegalFile

├── LegalFileClient

├── Document

├── DocumentVersion

├── Template

├── Variable

├── VariableCategory

├── Attachment

├── LegalResource

├── HistoryEntry

├── Feature

├── Plan

├── Entitlement

└── Settings

```



\---



\# EXPORTACIÓN



```text

Export

│

├── PDF

├── DOCX

├── HTML

├── Plain Text

├── Print

└── Final Snapshot

```



El módulo debe ser completamente independiente.



Cada formato debe constituir su propia capacidad.



Ejemplo:



```text

export.pdf

export.docx

export.html

```



Así pueden bloquearse individualmente.



\---



\# IMPORTACIÓN



```text

Import

│

├── Documents

├── PDF

├── DOCX

├── Templates

├── Database

└── Lawlet Backup

```



\---



\# RESPALDOS



```text

Backup

│

├── Manual Backup

├── Automatic Backup

├── Restore

├── Complete Export

├── Integrity Verification

└── Backup History

```



La versión Tauri debe permitir respaldar:



```text

Base de datos

\+

Configuración

\+

Plantillas

\+

Documentos

\+

Variables

\+

Biblioteca

```



\---



\# SEGURIDAD



```text

Security

│

├── Application Lock

├── Local Profile

├── Database Protection

├── Input Validation

├── File Validation

├── Permissions

├── Feature Authorization

├── Audit

└── Sensitive Data Protection

```



\---



\# CONFIGURACIÓN



```text

Settings

│

├── General

├── Lawyers

├── Principal Lawyer

├── Editor

├── Variables

├── Variable Categories

├── Triggers

├── Auto Save

├── Appearance

├── Documents

├── Legal Library

├── Backup

├── Export

├── Premium

├── Donations

└── Application

```



\---



\# INTERFAZ PRINCIPAL



```text

UI

│

├── Dashboard

├── Editor

├── Clients

├── Lawyers

├── Cases

├── Legal Files

├── Documents

├── Templates

├── Variables

├── Legal Library

├── Search

├── History

├── Settings

│

├── Premium

│   └── Upgrade

│

└── Support

&#x20;   └── Donate with PayPal

```



\---



\# ESTRUCTURA FÍSICA PROPUESTA



```text

lawlet/

│

├── apps/

│   ├── web/

│   └── desktop/

│

├── packages/

│   │

│   ├── core/

│   │

│   ├── domain/

│   │

│   ├── lawyers/

│   ├── clients/

│   ├── intake/

│   ├── cases/

│   ├── legal-files/

│   │

│   ├── editor/

│   ├── documents/

│   ├── templates/

│   │

│   ├── variables/

│   ├── autocomplete/

│   │

│   ├── legal-library/

│   ├── document-manager/

│   ├── search/

│   ├── history/

│   │

│   ├── persistence/

│   ├── platform/

│   │

│   ├── feature-access/

│   ├── premium/

│   ├── donations/

│   │

│   ├── backup/

│   ├── import/

│   ├── export/

│   ├── security/

│   ├── settings/

│   └── ui/

│

├── src-tauri/

│   ├── src/

│   ├── capabilities/

│   ├── migrations/

│   └── tauri.conf.json

│

├── tests/

│

├── docs/

│   ├── architecture/

│   ├── database/

│   ├── modules/

│   └── decisions/

│

└── package.json

```



\---



\# REGLA PARA TODOS LOS MÓDULOS



Todo módulo nuevo debe seguir conceptualmente:



```text

module/

│

├── domain/

├── application/

├── infrastructure/

├── presentation/

├── tests/

└── index

```



Donde:



```text

domain

&#x20;   reglas y entidades



application

&#x20;   casos de uso



infrastructure

&#x20;   SQLite, IndexedDB, archivos, Tauri, servicios



presentation

&#x20;   React y componentes visuales

```



La interfaz nunca debe contener directamente las reglas del negocio.



\---



\# REGLA PREMIUM OBLIGATORIA



Toda nueva funcionalidad debe declarar:



```text

featureKey

```



Ejemplo:



```text

featureKey: "templates.create"

```



Antes de ejecutar:



```text

featureAccess.can("templates.create")

```



Resultado:



```text

true

```



permite ejecutar.



Resultado:



```text

false

```



bloquea la operación.



Este mismo sistema debe utilizarse en Web y Tauri.



\---



\# REGLA DE DISEÑO



No desarrollar Lawlet como una colección de páginas aisladas.



Desarrollarlo como un conjunto de dominios independientes conectados mediante contratos.



Conceptualmente:



```text

&#x20;               Lawlet Core

&#x20;                   │

&#x20;       ┌───────────┼───────────┐

&#x20;       │           │           │

&#x20;    Clients      Cases       Editor

&#x20;       │           │           │

&#x20;       └─────── Variables ─────┘

&#x20;                   │

&#x20;                Storage

&#x20;                   │

&#x20;          ┌────────┴────────┐

&#x20;          │                 │

&#x20;         Web              Tauri

```



\---



\# MODELO CONCEPTUAL PRINCIPAL



```text

Abogado

&#x20;  │

&#x20;  ├───────────────┐

&#x20;  │               │

&#x20;  ▼               ▼

Cliente ──────── Caso

&#x20;                  │

&#x20;                  ├── Diagnóstico inicial

&#x20;                  │

&#x20;                  ├── Escritos

&#x20;                  │

&#x20;                  ├── Documentos

&#x20;                  │

&#x20;                  ├── Variables locales

&#x20;                  │

&#x20;                  ├── Historial

&#x20;                  │

&#x20;                  └── Expedientes

&#x20;                        │

&#x20;                        ├── Documentos

&#x20;                        ├── Escritos

&#x20;                        ├── Etapas

&#x20;                        └── Historial

```



`Diagnóstico inicial` solamente representa el estado encontrado durante el primer contacto.



No representa el estado posterior del asunto.



\---



\# OBJETIVO DE LA PRIMERA ETAPA



No intentar construir todas las funciones simultáneamente.



La primera arquitectura funcional debe demostrar correctamente:



```text

Lawlet abre

&#x20;   ↓

Abogado principal

&#x20;   ↓

Registrar cliente

&#x20;   ↓

Primer contacto

&#x20;   ↓

Diagnóstico inicial

&#x20;   ↓

Crear caso

&#x20;   ↓

Abrir editor

&#x20;   ↓

Crear escrito

&#x20;   ↓

Utilizar variables

&#x20;   ↓

Guardar

&#x20;   ↓

Relacionar escrito con caso

```



Posteriormente:



```text

Caso

&#x20;   ↓

Crear / relacionar expediente

&#x20;   ↓

Agregar PDFs

&#x20;   ↓

Historial

&#x20;   ↓

Plantillas

&#x20;   ↓

Biblioteca jurídica

```



El sistema `Feature Access` debe existir desde la primera etapa aunque inicialmente todas las capacidades aparezcan habilitadas.



\---



\# INSTRUCCIÓN PARA EL AGENTE DE DESARROLLO



Antes de escribir código, analizar esta especificación y convertirla en una arquitectura modular.



No implementar funciones completas todavía.



Generar primero:



\* arquitectura técnica;

\* árbol real de directorios;

\* entidades;

\* relaciones de base de datos;

\* interfaces;

\* contratos;

\* dependencias entre módulos;

\* registro de capacidades;

\* flujo Web/Tauri;

\* plan de desarrollo por etapas.



Al implementar cualquier funcionalidad nueva:



\* identificar el módulo al que pertenece;

\* crear su `featureKey`;

\* mantener lógica y UI separadas;

\* evitar dependencias circulares;

\* utilizar interfaces para infraestructura;

\* escribir código reutilizable entre Web y Tauri;

\* no duplicar lógica por plataforma;

\* documentar decisiones arquitectónicas importantes;

\* mantener preparado el sistema para Premium;

\* no romper las relaciones Cliente → Caso → Expediente;

\* conservar el diagnóstico como dato histórico del primer contacto.



La prioridad de Lawlet es una arquitectura sostenible, modular y extensible antes que una implementación rápida.



Esta versión ya puede utilizarse como especificación maestra para un agente de programación. El siguiente paso lógico sería convertirla en un `AGENTS.md` que obligue al agente a respetar estas reglas durante cada modificación del proyecto.



