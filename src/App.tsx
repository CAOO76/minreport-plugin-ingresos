import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Estado para los campos del formulario
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number | ''>('');

  // Estado para almacenar el contexto recibido de MINREPORT
  const [sessionData, setSessionData] = useState(null);

  // Efecto para escuchar mensajes del núcleo de MINREPORT
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'SESSION_DATA') {
        console.log('Datos de sesión recibidos:', event.data.payload);
        setSessionData(event.data.payload);
      }
    };

    window.addEventListener('message', handleMessage);

    // Limpia el listener cuando el componente se desmonte
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  // Función para manejar el registro del ingreso
  const handleRegister = () => {
    if (!description || amount === '' || amount <= 0) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    const message = {
      type: 'MINREPORT_ACTION',
      payload: {
        action: 'CREATE_TRANSACTION',
        data: {
          type: 'income',
          description: description,
          amount: amount,
        },
      },
    };

    // Enviar el mensaje al núcleo de MinReport
    window.parent.postMessage(message, '*');

    // Limpiar los campos después del registro
    setDescription('');
    setAmount('');
    alert('Ingreso registrado.');
  };

  return (
    <div>
      <h2>Registrar Nuevo Ingreso</h2>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descripción"
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
        placeholder="Monto"
      />
      <button onClick={handleRegister}>Registrar Ingreso</button>
    </div>
  );
}

export default App;
