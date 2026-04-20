from flask import Flask, request, jsonify, send_from_directory
import sqlite3
import os  

app = Flask(__name__)


def crear_bd():
    conn = sqlite3.connect("coordenadas.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS coordenadas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            lat REAL,
            lng REAL
        )
    """)

    conn.commit()
    conn.close()

crear_bd()

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def archivos(path):
    return send_from_directory('.', path)

@app.route('/guardar', methods=['POST'])
def guardar():
    datos = request.get_json()

    conn = sqlite3.connect("coordenadas.db")
    cursor = conn.cursor()

    for c in datos:
        cursor.execute(
            "INSERT INTO coordenadas (lat, lng) VALUES (?, ?)",
            (c['lat'], c['lng'])
        )

    conn.commit()
    conn.close()

    return jsonify({"mensaje": "Guardado correctamente"})


if __name__ == '__main__':
    port = int(os.environ.get("PORT", 10000))
    app.run(host="0.0.0.0", port=port)