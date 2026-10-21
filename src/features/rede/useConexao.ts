import NetInfo, { type NetInfoStateType } from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export type Conexao = {
  conectado: boolean;
  tipo: NetInfoStateType;
};

/**
 * Começa como conectado de propósito: o primeiro evento do NetInfo
 * leva alguns milissegundos, e assumir offline faria a faixa vermelha
 * piscar na abertura de todo mundo.
 */
const INICIAL: Conexao = {
  conectado: true,
  tipo: 'unknown' as NetInfoStateType,
};

export function useConexao(): Conexao {
  const [conexao, setConexao] = useState<Conexao>(INICIAL);

  useEffect(() => {
    const cancelarInscricao = NetInfo.addEventListener((estado) => {
      setConexao({
        // isConnected pode vir null enquanto o estado não é conhecido
        conectado: estado.isConnected !== false,
        tipo: estado.type,
      });
    });

    return cancelarInscricao;
  }, []);

  return conexao;
}

const rotulos: Partial<Record<NetInfoStateType, string>> = {
  wifi: 'Wi-Fi',
  cellular: 'Rede celular',
  ethernet: 'Cabo',
  bluetooth: 'Bluetooth',
  wimax: 'WiMAX',
  vpn: 'VPN',
  other: 'Outra',
  none: 'Sem conexão',
  unknown: 'Desconhecida',
};

export function rotuloConexao(conexao: Conexao): string {
  if (!conexao.conectado) return 'Sem conexão';
  return rotulos[conexao.tipo] ?? 'Desconhecida';
}
