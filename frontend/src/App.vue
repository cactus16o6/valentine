<script setup>
import { ref, onMounted } from 'vue'


import { db } from '@/firebase'
import { ref as dbRef, push, serverTimestamp } from "firebase/database"

async function sayYes() {
  try {
    await push(dbRef(db, 'valentineResponses'), {
      response: "Ja",
      timestamp: serverTimestamp()
    })
    alert("Danke! Deine Zustimmung wurde gespeichert ❤️")
  } catch (error) {
    console.error("Fehler beim Speichern:", error)
    alert("Ups, etwas ist schiefgelaufen 😅")
  }
}

const posX = ref(0)
const posY = ref(0)
let mainWidth = 0
let mainHeight = 0

// Funktion zum Berechnen der Main-Größe, auch bei Resize
function updateMainSize() {
  const main = document.querySelector('main')
  mainWidth = main.clientWidth
  mainHeight = main.clientHeight
}

onMounted(() => {
  updateMainSize()
  // Fenstergröße überwachen für Responsive
  window.addEventListener('resize', updateMainSize)
})

function moveNo(event) {
  const button = event.target

  const maxX = mainWidth - button.offsetWidth
  const maxY = mainHeight - button.offsetHeight

  // Zufällige Position innerhalb von main
  posX.value = Math.floor(Math.random() * maxX)
  posY.value = Math.floor(Math.random() * maxY)
}
</script>

<template>
  <main>
    <img src="@/assets/mascha.jpg" alt="Mascha Bär" class="mascha-img" />

    <h1>Mascha Bär, willst du mein Valentin sein?</h1>

    <section class="button-section">
      <button class="yes-btn" @click="sayYes">Ja</button>
      
      <button 
        class="no-btn"
        :style="{ left: posX + 'px', top: posY + 'px' }"
        @mouseenter="moveNo"
      >
        Nein
      </button>
    </section>
  </main>
</template>

<style>
body {
  background-color: pink;
  margin: 0;
  font-family: sans-serif;
}

main {
  text-align: center;
  margin: 5vh auto;
  padding: 20px;
  border-radius: 18px;
  background-color: rgb(255, 247, 248);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  max-width: 90vw; /* passt auf kleine Bildschirme */
  position: relative;
}

.mascha-img {
  width: 80%;
  max-width: 300px;
  height: auto;
  border-radius: 10px;
}

h1 {
  font-size: 1.5em;
  margin: 20px 0;
}

.button-section {
  display: flex;
  justify-content: center;
  gap: 20px;
  position: relative;
  height: 120px; /* ausreichend Platz für den fliehenden Button */
  margin-top: 20px;
}

button {
  padding: 10px 20px;
  font-size: 1em;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  min-width: 80px;
}

.yes-btn {
  background-color: palevioletred;
  color: white;
  height: 40px;
}

.no-btn {
  position: absolute;
}
</style>
