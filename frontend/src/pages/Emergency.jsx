import React, { useEffect, useState } from 'react'

const helplineData = {
  IN: {
    country: 'India',
    lines: [
      { name: 'iCall Psychological Helpline', hours: 'Mon-Sat 8am-10pm', number: '9152987821' },
      { name: 'Vandrevala Foundation', hours: '24/7', number: '18602662345' },
      { name: 'NIMHANS Helpline', hours: '24/7', number: '08046110007' },
      { name: 'Emergency Services', hours: '24/7', number: '112', urgent: true },
    ]
  },
  DEFAULT: {
    country: 'International',
    lines: [
      { name: 'Emergency Services', hours: '24/7', number: '112', urgent: true },
    ]
  }
}

export default function Emergency() {
  const [data, setData] = useState(helplineData.DEFAULT)
  const [loading, setLoading] = useState(true)
  const [centers, setCenters] = useState([])
  const [gpsLoading, setGpsLoading] = useState(false)
  const [gpsError, setGpsError] = useState('')
  const [searched, setSearched] = useState(false)

  useEffect(function () {
    fetch('https://ipapi.co/json/')
      .then(function (r) { return r.json() })
      .then(function (d) {
        setData(helplineData[d.country_code] || helplineData.DEFAULT)
        setLoading(false)
      })
      .catch(function () { setLoading(false) })
  }, [])

  function findCenters() {
    setSearched(true)
    setGpsLoading(true)
    setGpsError('')

    navigator.geolocation.getCurrentPosition(
      function (pos) {
        var lat = pos.coords.latitude
        var lon = pos.coords.longitude

        var q = '[out:json][timeout:25];(node[amenity=hospital](around:5000,' + lat + ',' + lon + ');node[amenity=clinic](around:5000,' + lat + ',' + lon + '););out body;'

        fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: q })
          .then(function (r) { return r.json() })
          .then(function (json) {
            var list = json.elements
              .filter(function (e) { return e.tags && e.tags.name })
              .map(function (e) {
                var R = 6371
                var dLat = (e.lat - lat) * Math.PI / 180
                var dLon = (e.lon - lon) * Math.PI / 180
                var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(lat * Math.PI / 180) * Math.cos(e.lat * Math.PI / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2)
                var dist = (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1)

                return {
                  name: e.tags.name,
                  type: e.tags.amenity || 'center',
                  distance: dist,
                  lat: e.lat,
                  lon: e.lon
                }
              })
              .sort(function (a, b) { return a.distance - b.distance })
              .slice(0, 8)

            setCenters(list)

            if (list.length === 0) {
              setGpsError('No centers found within 5km.')
            }

            setGpsLoading(false)
          })
          .catch(function () {
            setGpsError('Could not fetch centers.')
            setGpsLoading(false)
          })
      },
      function () {
        setGpsError('Location permission denied.')
        setGpsLoading(false)
      }
    )
  }

  return (
    React.createElement('div', { style: styles.page },

      React.createElement('div', { style: styles.header },
        React.createElement('h1', null, '🚨 Emergency Help'),
        React.createElement('p', null, 'You are not alone. Help is always available.'),
        loading
          ? React.createElement('p', { style: styles.loading }, 'Detecting location...')
          : React.createElement('p', { style: styles.country }, 'Showing helplines for: ' + data.country)
      ),

      data.lines.map(function (line, i) {
        return React.createElement('div', { key: i, style: line.urgent ? styles.urgentCard : styles.card },
          React.createElement('h3', null, line.name),
          React.createElement('p', null, line.hours),
          React.createElement('a', {
            href: 'tel:' + line.number,
            style: line.urgent ? styles.urgentBtn : styles.callBtn
          }, '📞 Call: ' + line.number)
        )
      }),

      React.createElement('div', { style: styles.gpsBox },
        React.createElement('h3', null, '📍 Find Nearby Hospitals'),
        React.createElement('p', { style: styles.subText }, 'Uses GPS to find centers within 5km'),

        searched === false
          ? React.createElement('button', { onClick: findCenters, style: styles.btn }, 'Find Nearby Centers')
          : null,

        gpsLoading ? React.createElement('p', { style: styles.loading }, 'Searching...') : null,
        gpsError ? React.createElement('p', { style: styles.error }, gpsError) : null
      ),

      centers.length > 0
        ? React.createElement('div', null,
          React.createElement('h3', { style: styles.sectionTitle }, 'Nearby Centers (' + centers.length + ')'),

          centers.map(function (c, i) {
            return React.createElement('div', { key: i, style: styles.card },
              React.createElement('div', { style: styles.row },
                React.createElement('div', null,
                  React.createElement('h4', { style: { margin: 0 } }, c.name),
                  React.createElement('p', { style: styles.type }, c.type)
                ),
                React.createElement('span', { style: styles.distance }, c.distance + ' km')
              ),

              React.createElement('a', {
                href: 'https://www.openstreetmap.org/?mlat=' + c.lat + '&mlon=' + c.lon + '&zoom=16',
                target: '_blank',
                rel: 'noreferrer',
                style: styles.mapBtn
              }, 'View on Map')
            )
          })
        )
        : null,

      React.createElement('div', { style: styles.footer },
        React.createElement('p', null, 'These feelings are temporary. You are strong 💙')
      )
    )
  )
}

const styles = {
  page: {
    padding: '24px',
    maxWidth: '600px',
    margin: '0 auto',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea, #764ba2)'
  },

  header: {
    textAlign: 'center',
    marginBottom: '24px',
    color: 'white'
  },

  loading: {
    color: '#ddd'
  },

  country: {
    color: '#c7d2fe',
    fontWeight: 'bold'
  },

  card: {
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '16px',
    color: 'white'
  },

  urgentCard: {
    background: 'rgba(239,68,68,0.3)',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '16px',
    color: 'white'
  },

  callBtn: {
    display: 'inline-block',
    marginTop: '10px',
    padding: '10px 20px',
    background: '#6366f1',
    color: 'white',
    borderRadius: '8px',
    textDecoration: 'none'
  },

  urgentBtn: {
    display: 'inline-block',
    marginTop: '10px',
    padding: '10px 20px',
    background: '#ef4444',
    color: 'white',
    borderRadius: '8px',
    textDecoration: 'none'
  },

  gpsBox: {
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '16px',
    textAlign: 'center',
    color: 'white'
  },

  subText: {
    color: '#ddd'
  },

  btn: {
    marginTop: '10px',
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer'
  },

  error: {
    color: '#ff6b6b'
  },

  sectionTitle: {
    color: 'white'
  },

  row: {
    display: 'flex',
    justifyContent: 'space-between'
  },

  type: {
    margin: 0,
    color: '#ddd'
  },

  distance: {
    background: '#6366f1',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '20px'
  },

  mapBtn: {
    display: 'inline-block',
    marginTop: '10px',
    padding: '10px 20px',
    background: '#06b6d4',
    color: 'white',
    borderRadius: '8px',
    textDecoration: 'none'
  },

  footer: {
    textAlign: 'center',
    padding: '20px',
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '16px',
    color: 'white'
  }
}