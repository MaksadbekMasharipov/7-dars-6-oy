// Object keylarni katta harfga o‘zgartirish

function upperCaseKeys(obj: Record<string, any>): object {
  const result: Record<string, any> = {}

  for (const key in obj) {
    result[key.toUpperCase()] = obj[key]
  }

  return result
}


// Stringni qisqartirish

function compressString(str: string): string {
  let result = ""
  let count = 1

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++
    } else {
      result += str[i] + count
      count = 1
    }
  }

  return result
}


// sudoku

function isValidSudoku(board: (number | string)[][]): boolean {
  const rows = new Set<string>()
  const cols = new Set<string>()
  const boxes = new Set<string>()

  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const val = board[i][j]

      // bo‘sh kataklarni skip qilamiz (0 yoki ".")
      if (val === 0 || val === ".") continue

      const rowKey = `${i}-${val}`
      const colKey = `${j}-${val}`
      const boxKey = `${Math.floor(i / 3)}-${Math.floor(j / 3)}-${val}`

      if (rows.has(rowKey) || cols.has(colKey) || boxes.has(boxKey)) {
        return false
      }

      rows.add(rowKey)
      cols.add(colKey)
      boxes.add(boxKey)
    }
  }

  return true
}

//  Anagramlarni guruhlash

function groupAnagrams(words: string[]): string[][] {
  const map: Record<string, string[]> = {}

  for (const word of words) {
    const key = word.split("").sort().join("")

    if (!map[key]) {
      map[key] = []
    }

    map[key].push(word)
  }

  return Object.values(map)
}


// Stringni qisqartirish

function compressString(str: string): string {
  let result = ""
  let count = 1

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++
    } else {
      result += str[i] + count
      count = 1
    }
  }

  return result
}