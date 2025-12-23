# Read Me

## Structure

~~~text
OPCUA Server
├─ Endpoint
│  └─ opc.tcp://127.0.0.1:4840
├─ AddressSpace
│  ├─ NamespaceArray
│  │  ├─ [0] http://opcfoundation.org/UA/
│  │  │  ├─ ObjectTypes
│  │  │  │  ├─ BaseObjectType
│  │  │  │  ├─ FolderType
│  │  │  │  └─ ServerType
│  │  │  ├─ VariableTypes
│  │  │  │  ├─ BaseVariableType
│  │  │  │  └─ AnalogItemType
│  │  │  ├─ DataTypes
│  │  │  │  ├─ Boolean
│  │  │  │  ├─ Int32
│  │  │  │  └─ Double
│  │  │  └─ ReferenceTypes
│  │  │     ├─ HasComponent
│  │  │     ├─ Organizes
│  │  │     └─ HasTypeDefinition
│  │  └─ [1] urn:vb-server:NodeOPCUA-Server
│  │     └─ Objects
│  │        ├─ Device_1 (UAObject)
│  │        │  ├─ Temperature (UAVariable : Double)
│  │        │  ├─ Pressure    (UAVariable : Double)
│  │        │  └─ Running     (UAVariable : Boolean)
│  │        └─ Device_2 (UAObject)
│  │           ├─ Speed       (UAVariable : Int32)
│  │           └─ Status      (UAVariable : String)
~~~

Einordnung des Baums:

Der Server ist die Laufzeit- und Kommunikationsschicht.

Der AddressSpace enthält das komplette Informationsmodell.

Namespaces trennen Standard- und eigene Modelle.

Devices sind als UAObject modelliert.

Variables sind konkrete Datenpunkte eines Geräts.

