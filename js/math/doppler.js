// Radar Doppler shift for a reflector moving with radial speed v (m/s, positive = approaching):
//   f_D = 2 v f₀ / c        (valid for v ≪ c; the factor 2 is because the wave goes there and back)
export const C = 299792458;   // speed of light, m/s

export function dopplerShift(v, f0) { return (2 * v * f0) / C; }
export function speedFromShift(fd, f0) { return (fd * C) / (2 * f0); }

// Transmit frequencies used in the chapter (typical values, not a specific device):
//   K-band traffic speed radar 24.125 GHz; C-band weather radar 5.6 GHz.
export const BANDS = { car: 24.125e9, rain: 5.6e9 };
