/** The year the designer started practising; her years of practice are counted from it. */
export const practiceStartYear = 2008

/** "18 лет", "21 год", "22 года" for the given year. */
export function yearsOfPractice(now = new Date()): string {
  const years = now.getFullYear() - practiceStartYear
  const lastTwo = years % 100
  const last = years % 10
  const word = lastTwo >= 11 && lastTwo <= 14 ? 'лет' : last === 1 ? 'год' : last >= 2 && last <= 4 ? 'года' : 'лет'
  return `${years} ${word}`
}
