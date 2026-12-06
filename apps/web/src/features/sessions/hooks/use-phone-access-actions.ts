'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useNotices } from '@/shared/hooks/use-notices';
import {
  type DeviceDto,
  devicesQuery,
  issuePairingCode,
  type PairingCodeDto,
  type PhoneAccessDto,
  phoneAccessQuery,
  revokeDevice,
  setPhoneAccess,
} from '../api/access';

/** Pendant l'appairage, la liste des téléphones se relit à cet intervalle pour voir arriver le nouveau. */
const WAITING_REFRESH_MS = 2000;

export interface PhoneAccessActions {
  /** undefined pendant le chargement, ou depuis le téléphone (réservé au poste) */
  access: PhoneAccessDto | undefined;
  cancelCode: () => void;
  /** Code d'appairage affiché ; null : fenêtre fermée */
  code: null | PairingCodeDto;
  devices: DeviceDto[] | undefined;
  /** Un nouveau code est demandé */
  issuing: boolean;
  isPending: boolean;
  newCode: () => void;
  pair: () => void;
  revoke: (id: string) => void;
  setEnabled: (enabled: boolean) => void;
  /** L'accès s'ouvre ou se ferme */
  switching: boolean;
}

/**
 * Accès depuis le téléphone : l'activer ouvre l'appairage par code, « Appairer un téléphone » en ouvre un autre, et
 * un téléphone nouvellement appairé ferme la fenêtre.
 */
export function usePhoneAccessActions(): PhoneAccessActions {
  const client = useQueryClient();
  const push = useNotices((state) => state.push);
  const [code, setCode] = useState<null | PairingCodeDto>(null);
  const known = useRef<Set<string>>(new Set());
  const { data: access, isPending } = useQuery(phoneAccessQuery);
  const { data: devices } = useQuery({ ...devicesQuery, refetchInterval: code ? WAITING_REFRESH_MS : false });
  const newCode = useMutation({ mutationFn: issuePairingCode, onSuccess: setCode });
  const enable = useMutation({
    mutationFn: () => setPhoneAccess(true),
    onSuccess: (status) => {
      client.setQueryData(phoneAccessQuery.queryKey, status);
      known.current = new Set((devices ?? []).map((device) => device.id));
      newCode.mutate();
    },
    onError: () =>
      push('L’accès du téléphone n’a pas pu s’ouvrir : ce poste n’a pas d’adresse sur le réseau local.', 'warning'),
  });
  const disable = useMutation({
    mutationFn: () => setPhoneAccess(false),
    onSuccess: (status) => client.setQueryData(phoneAccessQuery.queryKey, status),
  });
  const revoke = useMutation({
    mutationFn: revokeDevice,
    onSuccess: () => client.invalidateQueries({ queryKey: devicesQuery.queryKey }),
  });
  // Un téléphone nouvellement appairé ferme la fenêtre et rejoint la liste
  useEffect(() => {
    if (!code || !devices) return;
    if (devices.some((device) => !known.current.has(device.id))) {
      setCode(null);
      push('Téléphone appairé', 'success');
    }
  }, [code, devices, push]);
  const pair = () => {
    known.current = new Set((devices ?? []).map((device) => device.id));
    newCode.mutate();
  };
  return {
    access,
    cancelCode: () => setCode(null),
    code,
    devices,
    issuing: newCode.isPending,
    isPending,
    newCode: () => newCode.mutate(),
    pair,
    revoke: (id) => revoke.mutate(id),
    setEnabled: (enabled) => (enabled ? enable.mutate() : disable.mutate()),
    switching: enable.isPending || disable.isPending,
  };
}
