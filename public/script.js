document.getElementById('network-form').addEventListener('submit', async function(event) {
  event.preventDefault();

  const routers = document.getElementById('routers').value;
  const switches = document.getElementById('switches').value;
  const devices = document.getElementById('devices').value;

  // Enviar los datos al servidor para generar la red
  const response = await fetch('/generate-network', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ routers, switches, devices })
  });

  const data = await response.json();
  
  // Verificar la respuesta del servidor en la consola
  console.log('Server Response:', data);
  
  visualizeNetwork(data);
});

function visualizeNetwork(data) {
  const cy = cytoscape({
    container: document.getElementById('network-visualization'),
    elements: data.elements,
    style: [
      {
        selector: 'node',
        style: {
          'background-color': '#0074D9',
          'label': 'data(id)',
          'color': '#fff',
          'text-valign': 'center',
          'text-halign': 'center',
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 3,
          'line-color': '#ff8c00',
        }
      }
    ]
  });
}
