// <input type="time"> "08:00" verir, API "08:00:00" bekler
export function toApiTime(time: string): string {
  return time.length === 5 ? time + ':00' : time;
}
