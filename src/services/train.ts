import * as Linking from 'expo-linking';

const CONFIRMTKT_URL = 'https://www.confirmtkt.com';
const IRCTC_URL = 'https://www.irctc.co.in';

export const openTrainBooking = () => {
  Linking.openURL(CONFIRMTKT_URL);
};

export const openIRCTC = () => {
  Linking.openURL(IRCTC_URL);
};

export const openTrainSearch = (from: string, to: string, date: string) => {
  const url = `${CONFIRMTKT_URL}/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`;
  Linking.openURL(url);
};

export const getMockTrainData = () => {
  return [
    {
      trainNo: '12001',
      name: 'Rajdhani Express',
      from: 'Delhi',
      to: 'Mumbai',
      departureTime: '16:25',
      arrivalTime: '08:35',
      status: 'On Time' as const,
      fare: 3500,
    },
    {
      trainNo: '12951',
      name: 'Rajdhani Express',
      from: 'Delhi',
      to: 'Mumbai',
      departureTime: '17:30',
      arrivalTime: '10:00',
      status: 'Delayed' as const,
      delayMinutes: 25,
      fare: 3500,
    },
    {
      trainNo: '12137',
      name: 'Punjab Mail',
      from: 'Delhi',
      to: 'Mumbai',
      departureTime: '19:20',
      arrivalTime: '14:15',
      status: 'On Time' as const,
      fare: 1800,
    },
  ];
};

export const getMockTrainStatus = (trainNo: string) => {
  const statuses = ['On Time', 'Delayed', 'On Time', 'On Time', 'Delayed'] as const;
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  
  return {
    trainNo,
    status: randomStatus,
    delayMinutes: randomStatus === 'Delayed' ? Math.floor(Math.random() * 60) + 10 : 0,
    lastUpdated: new Date().toLocaleTimeString(),
    currentStation: 'Nagpur',
    scheduledArrival: '14:30',
    actualArrival: randomStatus === 'Delayed' ? `15:${Math.floor(Math.random() * 30)}` : '14:30',
  };
};
