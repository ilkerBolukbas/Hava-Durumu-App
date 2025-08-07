import { useState } from 'react'
import './styles.css'

/* Challenge

Hava durumu verileri şu anda JSX'e sabit olarak kodlanmıştır. Göreviniz, uygulamanın dinamik olabilmesi için JavaScript aracılığıyla eklemektir. 
      
    1. Günün şu anda Pazartesi, Salı veya Çarşamba olarak ayarlanmış olmasına bağlı olarak, uygulama aşağıdakiler için doğru öğeleri otomatik olarak görüntülemek üzere durumu kullanmalıdır:
        - arka plan resmi
        - emoji simgesi (☀️, 🌧️ veya ❄️)
        - hava durumu
        - düşük & yüksek sıcaklıklar
        - haftanın günü
    
    2. Test butonuna tıkladığınızda, uygulama bir sonraki gün için yukarıda listelenen doğru öğelerin tümünü weatherData array'inde göstermelidir: Pazartesi -> Salı -> Çarşamba -> Pazartesi, vb. 
    
    3. WeatherData array taşınabilir, ancak başka bir şekilde değiştirilmemelidir. 
       
    4. Kod düzenli ve kolay anlaşılır olmalıdır. 
*/

export default function App() {
  const weatherData = [
    {
      id: 0,
      day: 'Pazartesi',
      condition: 'Güneşli',
      lowTemp: 20,
      highTemp: 38,
    },
    {
      id: 1,
      day: 'Salı',
      condition: 'Yağmurlu',
      lowTemp: 8,
      highTemp: 15,
    },
    {
      id: 2,
      day: 'Çarşamba',
      condition: 'Karlı',
      lowTemp: -5,
      highTemp: 3,
    },
  ]

  // Başlangıç indexi 0 (Pazartesi)
  const [currentDayIndex, setCurrentDayIndex] = useState(0)

  // Şu anki günün verisi
  const currentDay = weatherData[currentDayIndex]

  // Koşullu className ve emoji belirle
  const backgroundClass =
    currentDay.condition === 'Güneşli'
      ? 'gunesli-background'
      : currentDay.condition === 'Yağmurlu'
      ? 'yagmurlu-background'
      : 'karlı-background'

  const emoji =
    currentDay.condition === 'Güneşli'
      ? '☀️'
      : currentDay.condition === 'Yağmurlu'
      ? '🌧️'
      : '❄️'

  // Butona tıklanınca bir sonraki güne geç
  function handleNextDay() {
    setCurrentDayIndex((prevIndex) =>
      prevIndex === weatherData.length - 1 ? 0 : prevIndex + 1
    )
  }

  return (
    <div className={`app-container ${backgroundClass}`}>
      <div className='weather-container'>
        <div className='icon'>{emoji}</div>
        <div className='condition-text'>{currentDay.condition}</div>
        <div className='temp-range-container'>
          <div className='low-temp-container'>
            <p className='low-temp-data'>{currentDay.lowTemp}°</p>
            <p>En Düşük</p>
          </div>
          <div className='high-temp-container'>
            <p className='high-temp-data'>{currentDay.highTemp}°</p>
            <p>En Yüksek</p>
          </div>
        </div>
        <div className='day'>{currentDay.day}</div>
      </div>
      <button onClick={handleNextDay}>Test</button>
    </div>
  )
}

