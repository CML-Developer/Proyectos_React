import React from 'react'

export const Servicios = () => {
  return (
    <div className='page'>
      <h1 className='heading'>Servicios</h1>

      <section className='services'>
        <article className='service'>
          <h2>Desarrollo web front-end</h2>
          <p>Creo la parte visual de tu web</p>
        </article>

        <article className='service'>
          <h2>Desarrollo web back-end</h2>
          <p>Creo la parte funcional de tu web</p>
        </article>
        
        <article className='service'>
          <h2>Posicionamiento web</h2>
          <p>Hago que tu web aparezca en Google y la vea la gente</p>
        </article>
      </section>
    </div>
  )
}
