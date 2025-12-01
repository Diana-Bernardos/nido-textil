# Instrucciones para Configurar MySQL Workbench

Sigue estos pasos para conectar tu base de datos y ejecutar el script de creación.

## 1. Abrir MySQL Workbench
Abre la aplicación **MySQL Workbench** en tu computadora.

## 2. Crear una Nueva Conexión
1.  En la pantalla de inicio, haz clic en el icono **(+)** junto a "MySQL Connections".
2.  Se abrirá una ventana llamada "Setup New Connection".
3.  Llena los siguientes datos:
    *   **Connection Name:** `Nido Textil Local` (o el nombre que prefieras).
    *   **Hostname:** `127.0.0.1` (o `localhost`).
    *   **Port:** `3306` (por defecto).
    *   **Username:** `root` (o tu usuario de MySQL).
4.  Haz clic en **"Test Connection"**.
    *   Si te pide contraseña, ingrésala.
    *   Si la conexión es exitosa, verás un mensaje de éxito.
5.  Haz clic en **"OK"** para guardar la conexión.

## 3. Ejecutar el Script de Base de Datos
1.  Haz doble clic en la conexión que acabas de crear (`Nido Textil Local`) para abrirla.
2.  En el menú superior, ve a **File** > **Open SQL Script...**.
3.  Navega hasta la carpeta de tu proyecto (`C:\Users\diani\Desktop\nido-textil`) y selecciona el archivo `database_setup.sql`.
4.  El contenido del script aparecerá en el editor.
5.  Haz clic en el icono del **Rayo** (⚡) en la barra de herramientas (o presiona `Ctrl` + `Shift` + `Enter`) para ejecutar todo el script.

## 4. Verificar la Creación
1.  En el panel izquierdo (Navigator), busca la pestaña **Schemas**.
2.  Haz clic derecho en un espacio vacío y selecciona **"Refresh All"**.
3.  Deberías ver una nueva base de datos llamada `nido_textil_db`.
4.  Si expandes `Tables`, verás `clients`, `products` y `users`.

¡Listo! Tu base de datos está configurada.
