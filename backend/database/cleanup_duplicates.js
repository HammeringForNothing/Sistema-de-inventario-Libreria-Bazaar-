const fs = require('fs')
const path = require('path')
const sqlite3 = require('sqlite3').verbose()

const DB_PATH = path.join(__dirname, 'inventario.db')
const BACKUP_PATH = path.join(__dirname, `inventario.db.bak.${Date.now()}`)

if (!fs.existsSync(DB_PATH)) {
  console.error('No se encontró el archivo de base de datos en', DB_PATH)
  process.exit(1)
}

console.log('Creando backup de la base de datos en:', BACKUP_PATH)
fs.copyFileSync(DB_PATH, BACKUP_PATH)

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error abriendo la base de datos:', err.message)
    process.exit(1)
  }
  console.log('Conectado a la base de datos. Iniciando limpieza de duplicados...')
  runCleanup()
})

function runCleanup() {
  const tasks = [
    {
      name: 'proveedores (por nombre+telefono)',
      sql: `DELETE FROM proveedores WHERE id NOT IN (SELECT MIN(id) FROM proveedores GROUP BY nombre, telefono)`
    },
    {
      name: 'clientes (por email o nombre)',
      sql: `DELETE FROM clientes WHERE id NOT IN (SELECT MIN(id) FROM clientes GROUP BY COALESCE(email, nombre))`
    },
    {
      name: 'productos por codigo_barras (no nulos)',
      sql: `DELETE FROM productos WHERE codigo_barras IS NOT NULL AND id NOT IN (SELECT MIN(id) FROM productos WHERE codigo_barras IS NOT NULL GROUP BY codigo_barras)`
    }
  ]

  db.serialize(() => {
    tasks.forEach((t) => {
      db.run(t.sql, function(err) {
        if (err) {
          console.error(`Error limpiando ${t.name}:`, err.message)
        } else {
          console.log(`Limpieza ${t.name}: filas eliminadas = ${this.changes}`)
        }
      })
    })

    // Al finalizar, mostrar conteos totales
    db.get('SELECT (SELECT COUNT(*) FROM proveedores) as proveedores, (SELECT COUNT(*) FROM clientes) as clientes, (SELECT COUNT(*) FROM productos) as productos', (err, row) => {
      if (err) console.error('Error obteniendo conteos finales:', err.message)
      else console.log('Conteos finales:', row)
      db.close()
    })
  })
}
