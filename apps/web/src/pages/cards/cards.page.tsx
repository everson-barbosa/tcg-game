import { allCards } from '@tcg-game/cards'

export function CardsPage() {
  return <div>
    {allCards.map(card => (
      <div className='aspect-63/88 h-80' key={card.id} style={{
        backgroundImage: `url("/cards/${card.collection}/${card.cardId}/artwork.webp")`,
        backgroundSize: 'cover'
      }}>

      </div>
    ))}
  </div>
}
