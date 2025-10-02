const express = require('express');
const path = require('path');
const axios = require('axios');
const cors = require('cors'); // Habilitar solicitudes CORS
const app = express();

// Habilitar CORS
app.use(cors());

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Configurar el servidor para recibir datos en formato JSON
app.use(express.json());

// Endpoint para generar la red
app.post('/generate-network', async (req, res) => {
  const { routers, switches, devices } = req.body;

  try {
    // Llamada a la API de OpenAI con el endpoint correcto
    const openAIResponse = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-3.5-turbo', // Cambia a 'gpt-3.5-turbo' si no tienes acceso a gpt-4
      messages: [
        { role: 'system', content: 'You are a network engineer.' },
        {
          role: 'user',
          content: `Generate a network configuration with ${routers} routers, ${switches} switches, and ${devices} devices. Provide IPs, connections, and setup instructions.`
        }
      ],
      max_tokens: 500
    }, {
      headers: {
        'Authorization': ``, // Reemplaza con tu clave API
        'Content-Type': 'application/json'
      }
    });

    // Procesar la respuesta de OpenAI
    console.log('OpenAI Response:', openAIResponse.data);

    const networkConfig = openAIResponse.data.choices[0].message.content;

    // Generar los elementos del gráfico basados en la respuesta
    const elements = generateNetworkElements(networkConfig);

    res.json({ elements });
  } catch (error) {
    console.error('Error generating network configuration:', error.message);
    console.error('Error details:', error.response ? error.response.data : error);
    res.status(500).json({
      error: 'Error generating network configuration',
      details: error.response?.data || error.message
    });
  }
});

// Función para generar los elementos del gráfico
function generateNetworkElements(config) {
  return {
    elements: [
      { data: { id: 'router1' } },
      { data: { id: 'switch1' } },
      { data: { id: 'pc1' } },
      { data: { source: 'router1', target: 'switch1' } },
      { data: { source: 'switch1', target: 'pc1' } }
    ]
  };
}

// Iniciar el servidor
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
