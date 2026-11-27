import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';

export default function Calculadora() {
  // Equivalentes aos EditText e TextView do Kotlin
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState('');
  const [erro, setErro] = useState('');

  // Equivalente ao toDouble() do Kotlin (aceita vírgula como separador)
  function paraNumero(texto) {
    return parseFloat(texto.replace(',', '.'));
  }

  // Equivalente ao setOnClickListener de cada botão de operação
  function calcular(operacao) {
    Keyboard.dismiss();
    setErro('');

    // Melhoria sugerida no README: validar campos vazios / valores inválidos
    const a = paraNumero(numero1);
    const b = paraNumero(numero2);
    if (isNaN(a) || isNaN(b)) {
      setResultado('');
      setErro('Preencha os dois campos com números válidos.');
      return;
    }

    let valor;
    switch (operacao) {
      case '+':
        valor = a + b;
        break;
      case '-':
        valor = a - b;
        break;
      case '*':
        valor = a * b;
        break;
      case '/':
        // Melhoria sugerida no README: tratar divisão por zero
        if (b === 0) {
          setResultado('');
          setErro('Não é possível dividir por zero.');
          return;
        }
        valor = a / b;
        break;
    }

    // Limita a 2 casas decimais só quando necessário
    setResultado(String(Math.round(valor * 100) / 100).replace('.', ','));
  }

  // Equivalente ao botão Limpar
  function limpar() {
    setNumero1('');
    setNumero2('');
    setResultado('');
    setErro('');
  }

  const operacoes = ['+', '-', '*', '/'];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Calculadora</Text>

      <TextInput
        style={styles.input}
        placeholder="Número 1"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />
      <TextInput
        style={styles.input}
        placeholder="Número 2"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      <View style={styles.linhaBotoes}>
        {operacoes.map((op) => (
          <TouchableOpacity key={op} style={styles.botaoOp} onPress={() => calcular(op)}>
            <Text style={styles.botaoOpTexto}>{op}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.divisor} />

      <Text style={styles.rotulo}>Resultado:</Text>
      <Text style={styles.resultado}>{resultado}</Text>
      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <TouchableOpacity style={styles.botaoLimpar} onPress={limpar}>
        <Text style={styles.botaoLimparTexto}>Limpar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa', padding: 24, paddingTop: 56 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#1f2937', marginBottom: 24 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 14,
    fontSize: 18,
    marginBottom: 12,
  },
  linhaBotoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  botaoOp: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  botaoOpTexto: { color: '#fff', fontSize: 24, fontWeight: '600' },
  divisor: { height: 1, backgroundColor: '#d1d5db', marginVertical: 24 },
  rotulo: { fontSize: 16, color: '#6b7280' },
  resultado: { fontSize: 36, fontWeight: 'bold', color: '#111827', minHeight: 48 },
  erro: { color: '#dc2626', fontSize: 14, marginTop: 4 },
  botaoLimpar: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dc2626',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoLimparTexto: { color: '#dc2626', fontSize: 16, fontWeight: '600' },
});