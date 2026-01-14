import React from 'react'

const LandingCard = ({img, date, title}) => {
  return (
    <div>
        <img src={img} alt="" />
        <div>
            <div>
                <p></p>
                <p>{date}</p>
            </div>
            <h5>{title}</h5>
        </div>
    </div>
  )
}

export default LandingCard