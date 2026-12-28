/** The year the designer started practising; her years of practice are counted from it. */
export const practiceStartYear = 2008

/**
 * "18 лет", "21 года", "22 лет" for the given year.
 * The phrase follows «более», so the word is in the genitive case.
 */
export function yearsOfPractice(now = new Date()): string {
  const years = now.getFullYear() - practiceStartYear
  const word = years % 10 === 1 && years % 100 !== 11 ? 'года' : 'лет'
  return `${years} ${word}`
}
