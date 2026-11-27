import React from 'react'

const Profil = () => {
    const nom = "Adama";
    const prenom = "DIALLO";
    const age = 25;
    const metier = "Développeur web";
    const ville = "Dakar";
  return (
    <div>
      <h2>Profil</h2>
      <p>
        <strong>Nom:</strong> {nom}
        </p>
      <p><strong>Prénom:</strong> {prenom}</p>
      <p><strong>Âge:</strong> {age}</p>
      <p><strong>Métier:</strong> {metier}</p>
      <p><strong>Ville:</strong> {ville}</p>
    </div>
  )
}

export default Profil