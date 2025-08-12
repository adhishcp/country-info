export const getCurrentTimeInTimezone = (timezone: string): string => {
  try {
    // Convert timezone format from UTC+05:30 to proper timezone identifier
    let tzIdentifier = timezone;
    
    // Handle UTC offset format
    if (timezone.startsWith('UTC')) {
      const offsetMap: Record<string, string> = {
        'UTC+00:00': 'UTC',
        'UTC+01:00': 'Europe/London',
        'UTC+05:30': 'Asia/Kolkata',
        'UTC-05:00': 'America/New_York',
        'UTC-08:00': 'America/Los_Angeles',
        'UTC+09:00': 'Asia/Tokyo',
        'UTC+08:00': 'Asia/Shanghai',
        'UTC-03:00': 'America/Sao_Paulo',
        'UTC+02:00': 'Europe/Berlin',
        'UTC+10:00': 'Australia/Sydney',
      };
      tzIdentifier = offsetMap[timezone] || 'UTC';
    }

    const now = new Date();
    return now.toLocaleTimeString('en-US', {
      timeZone: tzIdentifier,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    console.warn(`Invalid timezone: ${timezone}`);
    return new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }
};

export const formatPopulation = (population: number): string => {
  if (population >= 1000000000) {
    return `${(population / 1000000000).toFixed(1)}B`;
  } else if (population >= 1000000) {
    return `${(population / 1000000).toFixed(1)}M`;
  } else if (population >= 1000) {
    return `${(population / 1000).toFixed(1)}K`;
  }
  return population.toString();
};

export const cn = (...classes: (string | undefined | null | boolean)[]): string => {
  return classes.filter(Boolean).join(' ');
};