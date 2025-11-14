import React from 'react'
import './CardSection.css'

function CardSection() {
    const cards = [
        { title: 'Sheba ', text: 'Sheba cat food is known for its soft texture and rich flavors that most cats enjoy.Sheba cat food is well-known for its premium, gourmet recipes made with tender meat and gravy, giving cats a luxurious and highly palatable mealtime experience.' },
        { title: 'Me-O', text: 'Me-O cat food offers affordable nutrition with a variety of flavors suitable for everyday feeding.Me-O cat food offers a wide range of affordable yet nutritious formulas that support overall health, providing essential vitamins, minerals, and flavors that appeal to even picky cats.' },
        { title: 'Drools', text: 'Drools provides high-protein cat food made with quality ingredients to support healthy growth.Drools cat food focuses on high-quality, protein-rich ingredients designed to promote strong muscles, a shiny coat, and proper growth, making it a trusted choice for many cat owners.' },
        { title: 'Whiskas', text: 'Whiskas cat food is popular for its crunchy kibbles and tasty wet food options that keep cats happy.Whiskas cat food combines crunchy kibbles and delicious wet meals that are crafted to meet the nutritional needs of cats at every life stage, helping keep them active, healthy, and satisfied.' }
    ];
    return (
        <section className="card-section">
            {cards.map((card, index) => (
                <div className="card" key={index} >
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                </div>
            ))}
        </section>

    )
}

export default CardSection
