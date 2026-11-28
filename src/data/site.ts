/** Egyetlen igazságforrás a cég adataihoz. Mindenhol innen olvassuk. */
export const site = {
  nev: 'Mérki Sváb Hús',
  szlogen: 'Ízek, amelyeket az idő sem tud elrontani',
  leiras:
    'Több mint 20 éve készítünk hagyományos sváb füstölt húsokat Mérken. Kézzel, családi recept alapján, adalékanyagok nélkül.',
  url: 'https://merkisvabhus.hu',
  cim: {
    utca: 'Béke utca 77.',
    varos: 'Mérk',
    iranyitoszam: '4351',
    orszag: 'HU',
  },
  // TODO: valódi telefonszámra cserélni indulás előtt!
  telefon: '+36 30 123 4567',
  telefonLink: '+36301234567',
  email: 'kapcsolat@merkisvabhus.hu',
  instagram: 'https://instagram.com/merkisvabhus',
  nyitvatartas: [
    { nap: 'Hétfő – Péntek', ido: '8:00 – 17:00' },
    { nap: 'Szombat', ido: '8:00 – 12:00' },
    { nap: 'Vasárnap', ido: 'Zárva' },
  ],
} as const;

export const nav = [
  { href: '/termekeink/', label: 'Termékeink' },
  { href: '/rolunk/', label: 'Rólunk' },
  { href: '/kapcsolat/', label: 'Kapcsolat' },
] as const;
