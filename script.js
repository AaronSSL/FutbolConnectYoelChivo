// DATOS FICTICIOS DE PARTIDOS
const partidos = [
  {
    id: 1,
    titulo: "Fútbol 7 - Surco",
    fecha: "28 Nov",
    hora: "8:00 PM",
    precio: "S/ 15.00",
    cupos: 2,
    dia: "sabado",
    horario: "noche",
    distancia: "5",
    imagen: "public/soccer-match-1.jpg",
  },
  {
    id: 2,
    titulo: "Fútbol 5 - Miraflores",
    fecha: "29 Nov",
    hora: "6:00 PM",
    precio: "S/ 12.00",
    cupos: 4,
    dia: "domingo",
    horario: "tarde",
    distancia: "8",
    imagen: "public/soccer-match-2.jpg",
  },
  {
    id: 3,
    titulo: "Fútbol 11 - San Isidro",
    fecha: "30 Nov",
    hora: "9:00 AM",
    precio: "S/ 20.00",
    cupos: 1,
    dia: "lunes",
    horario: "manana",
    distancia: "10",
    imagen: "public/soccer-match-3.jpg",
  },
  {
    id: 4,
    titulo: "Fútbol 7 - La Molina",
    fecha: "01 Dic",
    hora: "7:30 PM",
    precio: "S/ 18.00",
    cupos: 3,
    dia: "martes",
    horario: "noche",
    distancia: "15",
    imagen: "public/soccer-match-4.jpg",
  },
  {
    id: 5,
    titulo: "Fútbol 5 - Barranco",
    fecha: "02 Dic",
    hora: "5:00 PM",
    precio: "S/ 14.00",
    cupos: 2,
    dia: "miercoles",
    horario: "tarde",
    distancia: "12",
    imagen: "public/soccer-match-5.jpg",
  },
  {
    id: 6,
    titulo: "Fútbol 11 - Chorrillos",
    fecha: "03 Dic",
    hora: "8:30 PM",
    precio: "S/ 22.00",
    cupos: 5,
    dia: "jueves",
    horario: "noche",
    distancia: "18",
    imagen: "public/soccer-match-6.jpg",
  },
]

// RENDERIZAR PARTIDOS INICIALES
function renderizarPartidos(listaPartidos = partidos) {
  const grid = document.getElementById("matchesGrid")
  grid.innerHTML = ""

  if (listaPartidos.length === 0) {
    grid.innerHTML =
      '<div class="col-span-full text-center py-12"><p class="text-gray-600 text-lg">No se encontraron partidos con los filtros seleccionados.</p></div>'
    return
  }

  listaPartidos.forEach((partido) => {
    const card = document.createElement("div")
    card.className = "match-card bg-white rounded-xl shadow-md overflow-hidden"
    card.innerHTML = `
            <img src="${partido.imagen}" alt="${partido.titulo}" class="w-full h-40 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">${partido.titulo}</h3>
                <div class="space-y-2 mb-4 text-gray-600">
                    <p class="flex items-center gap-2">
                        <span class="text-lg">📅</span>
                        <strong>${partido.fecha}</strong> - ${partido.hora}
                    </p>
                    <p class="flex items-center gap-2">
                        <span class="text-lg">💰</span>
                        <strong>${partido.precio}</strong>
                    </p>
                    <p class="flex items-center gap-2">
                        <span class="text-lg">👥</span>
                        <strong>Faltan ${partido.cupos} jugadores</strong>
                    </p>
                </div>
                <button onclick="unirsePartido(${partido.id}, this)" class="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
                    Unirse
                </button>
            </div>
        `
    grid.appendChild(card)
  })
}

// UNIRSE A UN PARTIDO
function unirsePartido(id, button) {
  const partido = partidos.find((p) => p.id === id)
  if (partido && partido.cupos > 0) {
    partido.cupos -= 1

    const modal = document.getElementById("joinModal")
    const mensaje = document.getElementById("modalMessage")

    if (partido.cupos === 0) {
      mensaje.textContent = `¡Te has unido al partido "${partido.titulo}" exitosamente! Cupos restantes: LLENO ✅`
    } else {
      mensaje.textContent = `¡Te has unido al partido "${partido.titulo}" exitosamente! Cupos restantes: ${partido.cupos}`
    }

    modal.classList.remove("hidden")
    renderizarPartidos(partidos) // Actualizar visualización
  }
}

// CERRAR MODAL
function cerrarModal() {
  document.getElementById("joinModal").classList.add("hidden")
}

// FILTRAR PARTIDOS
function filtrarPartidos() {
  const dia = document.getElementById("filterDay").value
  const hora = document.getElementById("filterHour").value
  const distancia = document.getElementById("filterDistance").value

  const partidosFiltrados = partidos.filter((p) => {
    const cumpleDia = !dia || p.dia === dia
    const cumpleHora = !hora || p.horario === hora
    const cumpleDistancia = !distancia || Number.parseInt(p.distancia) <= Number.parseInt(distancia)

    return cumpleDia && cumpleHora && cumpleDistancia
  })

  renderizarPartidos(partidosFiltrados)
}

// GENERAR ESTRELLAS INTERACTIVAS
function generarEstrellas() {
  const container = document.getElementById("ratingStars")
  container.innerHTML = ""
  let calificacionActual = 0

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("span")
    star.className = "star inactive"
    star.textContent = "⭐"
    star.onclick = () => {
      calificacionActual = i
      actualizarEstrellas(i)
    }
    star.onmouseover = () => {
      actualizarEstrellas(i, true)
    }
    container.appendChild(star)
  }

  function actualizarEstrellas(cantidad, esHover = false) {
    const stars = document.querySelectorAll("#ratingStars .star")
    stars.forEach((star, index) => {
      if (index < cantidad) {
        star.classList.remove("inactive")
        star.classList.add("active")
      } else {
        star.classList.add("inactive")
        star.classList.remove("active")
      }
    })

    if (!esHover && cantidad > 0) {
      calificacionActual = cantidad
    }
  }

  container.onmouseout = () => {
    if (calificacionActual > 0) {
      actualizarEstrellas(calificacionActual)
    } else {
      document.querySelectorAll("#ratingStars .star").forEach((s) => {
        s.classList.add("inactive")
        s.classList.remove("active")
      })
    }
  }
}

// CERRAR MODAL AL HACER CLIC FUERA
document.addEventListener("click", (e) => {
  const modal = document.getElementById("joinModal")
  if (e.target === modal) {
    cerrarModal()
  }
})

// INICIALIZAR
document.addEventListener("DOMContentLoaded", () => {
  renderizarPartidos()
  generarEstrellas()
})
