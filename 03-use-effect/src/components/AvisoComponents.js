import React, { useEffect } from 'react'

export const AvisoComponents = () => {

  useEffect(() => {
    // Cuando el componente se monta
    alert('El componente AvisoComponents esta montado!!');

    // Cuando el componente de desmonta
    return() => {
      alert('Componente desmontado!!');
    }

  }, []); // Se ejecuta una vez, porque le paso al arrat vacío

  return (
    <div>
        <h1>Saludos Juan</h1>
        <button onClick={ e =>{
          alert('Bienvenido!!')
        }}>Mostrar alerta</button>
    </div>
  )
}
