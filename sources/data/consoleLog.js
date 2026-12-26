import * as THREE from 'three/webgpu'

const text = `
SATYAJIT BEURA
From Bhawanipatna to the Cosmos

╔═ Intro ═══════════════╗
║ Welcome to Beura Residency, you sneaky developer!
║ Student researcher from Odisha exploring AI, Biology and Space Science.
╚═══════════════════════╝

╔═ Socials ═══════════════╗
║ GitHub    ⇒ https://github.com/SatyajitBeura2468
║ Instagram ⇒ https://www.instagram.com/satyajitbeura2468/
║ ORCID     ⇒ https://orcid.org/0009-0006-4471-2845
║ Youtube   ⇒ https://www.youtube.com/@satyajitbeura_00
║ Medium    ⇒ https://medium.com/@satyajitbeura
║ X         ⇒ https://x.com/_satyajitbeura_
║ Blog      ⇒ https://satyajitbeura.blogspot.com/
╚═══════════════════════╝

╔═ Debug ═══════════════╗
║ You can access the debug mode by adding #debug at the end of the URL and reloading.
║ Press [V] to toggle the free camera.
╚═══════════════════════╝

╔═ Beura Labs ════════════╗
║ AI, Biology and Space Science, built from Bhawanipatna.
║ Tryin' To Do Better*
╚═══════════════════════╝

╔═ Field Notes ═════════════╗
║ Earlier work and details live in the Field Notes archive.
║ https://satyajitbeura2468.github.io/
╚═══════════════════════╝

╔═ Educational Background ═════════╗
║ Junagarh English School, Junagarh, Nursery to Class 3
║ MKM Centre of Education, Baladiamal, Kalahandi, Class 4
║ Vikash Group of Institutions, Bhawanipatna, Class 5
║ Odisha Adarsha Vidyalaya, Musiguda, Bhawanipatna, Class 6 to 12
╚═══════════════════════╝

╔═ Musics ══════════════╗
║ Music by Kounine, CC0 license.
║ https://linktr.ee/Kounine
╚═══════════════════════╝

╔═ Some more links ═════╗
║ Rapier (Physics library)  ⇒ https://rapier.rs/
║ Howler.js (Audio library) ⇒ https://howlerjs.com
║ Amatic SC (Fonts)         ⇒ https://fonts.google.com/specimen/Amatic+SC
║ Nunito (Fonts)            ⇒ https://fonts.google.com/specimen/Nunito?query=Nunito
╚═══════════════════════╝
`
let finalText = ''
let finalStyles = []
const stylesSet = {
    letter: 'color: #ffffff; font: 400 1em monospace;',
    pipe: 'color: #D66FFF; font: 400 1em monospace;',
}
let currentStyle = null
for(let i = 0; i < text.length; i++)
{
    const char = text[i]

    const style = char.match(/[╔║═╗╚╝╔╝]/) ? 'pipe' : 'letter'
    if(style !== currentStyle)
    {
        currentStyle = style
        finalText += '%c'

        finalStyles.push(stylesSet[currentStyle])
    }
    finalText += char
}

export default [finalText, ...finalStyles]