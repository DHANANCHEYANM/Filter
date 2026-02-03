import React from 'react'

export default function CharacterCard({ character }) {
  return (
      <div className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>Status: {character.status}</p>
      <p>Gender: {character.gender}</p>
    </div>
  )
}
