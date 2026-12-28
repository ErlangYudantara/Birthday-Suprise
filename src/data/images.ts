// Tempel link "Bagikan" Google Drive di antara tanda kutip.
// Contoh: 'https://drive.google.com/file/d/ID_FILE/view?usp=sharing'
const drive = (link: string) => {
  const id = link.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/)
  return id ? `https://drive.google.com/thumbnail?id=${id[1] ?? id[2]}&sz=w1600` : link
}
export const images = {
  main: drive('https://drive.google.com/file/d/1k8QIXoEMjhWDC-WujgoYJ8-8e1rYJsmM/view'),
  small: drive('https://drive.google.com/file/d/1a8Bivis16RpTFpuXhht2oIk-Ucpc2rKi/view'),
  memories: [
    drive('https://drive.google.com/file/d/1tLT6YJopIS3znsUDmeZ27JbOoPLwZbfG/view'),
    drive('https://drive.google.com/file/d/1fn0983uGm2CKOaUFAxy-543D3WPSPn7u/view'),
    drive('https://drive.google.com/file/d/1QQneOwhXRbJoJgrxND5jSum7TM1u1q90/view'),
    drive('https://drive.google.com/file/d/1eqDsydOLaFoXdiNrRPHkkcXe-G1-WBvc/view'),
    drive('https://drive.google.com/file/d/1RUJcwGDMq1FmCBxQLFcCoF1fqa5d4tQf/view'),
    drive('https://drive.google.com/file/d/19kkusouuU1VSu4qvdWkDG8Uls5i7ZRsO/view'),
    drive('https://drive.google.com/file/d/1lKOwYTZcB1nfj50dassUjRof21XNcv8F/view'),
    drive('https://drive.google.com/file/d/1pU-7wFpSUMwti1U-m7qtQD2ecBZ1IWRi/view'),
    drive('https://drive.google.com/file/d/114STnk2OMuYYcra-uZVH4C6B_fq5xeQ6/view'),
    drive('https://drive.google.com/file/d/1LE--uEV8p6VZ4VHOkNZCEZOsJjIBNyEW/view'),
    drive('https://drive.google.com/file/d/1L1Pyii4YNIw-80tSeMOPZ-VuOpZGXcxP/view'),
  ],
  secret: drive('https://drive.google.com/file/d/1YAb41dKJgkjyMtfHJz_pgMcw9E0r2xb9/view'),
  lotso: drive('https://drive.google.com/file/d/1h5t-OCtSdYASPHDU91uWnNPHDwFPybWU/view'),
  nick: drive('https://drive.google.com/file/d/1BgSX0jRrzLD5brZdrqVjQlMRoPZOHiGU/view'),
  judy: drive('https://drive.google.com/file/d/1YCgJTG2wNucJWhYW12_zT4RImQlEAXqe/view'),
}