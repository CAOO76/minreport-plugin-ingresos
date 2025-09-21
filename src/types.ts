/**
 * Define la estructura de los datos de la transacción que se enviarán
 * al núcleo de MINREPORT.
 */
export interface TransactionData {
  type: 'income';
  description: string;
  amount: number;
}

/**
 * Define la estructura esperada para los datos de contexto recibidos
 * desde el núcleo de MINREPORT. (Ejemplo)
 */
export interface MinReportContext {
  user: {
    id: string;
    name: string;
    email: string;
  };
  project: {
    id: string;
    name: string;
  };
}