export type Memory = { image: string; caption: string; month: number; date?: string; description?: string }

const NAMA = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

// ID file Google Drive, satu baris per bulan (Januari sampai Desember)
const foto = [
  '1VnrMKNcromaOyjnYXOcCiNYnL5nwJSua 13yZbhHxKnN76Uare8ullfpJFhbuoCuNw 1x46arYpekr1PMfuovLLeJ5ortod0hwuj 1-PmiFbV0nSdx_UB3tPsHm-FGiitg2cmC',
  '1KAlfN_TN2jFRMWsWn37RMjneQj8G-suv 1R_wxHzqIgelP4FGJK4_XhJZ90pTbytd4 1u4F8onAZH2ad2AxsueRneQZGCZsByQ56 1crRMaCBMvLgseWSd-KbdRUOxfAkqYrN7',
  '1c9iGHqdXYtXNigMy3SldL1N5pD3wQ_7Q 12knP6YJdScGXHrMQY-Ns_Pv17MVVi4uY 1cHnEWfU88hxFOL3ijU_es_vQodmkc2YP 1PM08Ga-r7X2SOcjwLwJcXsztnDAb4g4p',
  '19My7FlSKtijThEt3s031FoZGTeptTqBx 1XNH7dGjEHdc_ZyUP6joyYe4R5KFC_YWx 18nnEdWbXqNDd39ugbJqaI1-X8RYou7xl 1q9T8NPO_vHBxXHkz6j7JbT0JMwSRW3B2',
  '1PvpeAtrbNK5gUuCWuyN4vpa_lj7jQrFW 1fDgm3ECBM5wrgfjaHZGDEQj-0pB5dZ-6 11KcKtf8F-zvg9DXBUq77Lm2-rm0NlQ9V 1EZjhSs_cPevpZnEtVpjVQ-2q31Ut09Sg',
  '1HL1yUc6WlQreIDsLg0BZfwaZ5QP5Dhma 18zVbEbRoJvs-VDDXM2we7e34j29wzy_h 1p1GaHctI0K3nkHkRO3RjsPCk05QdFoCo 17lZpS_7mW2YxBu8uHAq2iQT6roooN8jN',
  '1zyuLfJcrxI_NulVXbhUSOJNiJU3x5_TY 1GkPBRHVCibRormeXbH0rwEyQXeEcEqas 1n2vNd8ylIvKpT97AGeLAzZBjalViIRiF 1p2kCSx74h7iW3ZvLwTG_otDfuz6QL_Q6',
  '1r_ga4KdOtNUMX6q1wGK1jMGSHUHUL1OE 1dsM53pEBsUyTXzU7hI8RXw6uOi7C--C0 1efTYIToJ7yBYw6CyPAAl7P7wQ_cNs3LT 1QHihEPc_O4Gcxeevi-9TUHFuZLHS52Yt',
  '1Czx_JnAV5ZcoMQ-0fxRjQxrINCQBB_DW 1z5u4VAtTY9hLMwKz7xIyBXQ5W4lOykIz 1Xax8uJmh2ZUMRXkUWtX9FuPwElSt0hPC 1n2vNd8ylIvKpT97AGeLAzZBjalViIRiF',
  '1kX_Bpmr4Lbs_ra-FUPw4X74vvv90Nmbp 19Aiv_AJRuvo5LOCB8kJv2lizGGokbDoO 1d2fE6l1GMeOVeUpSagtoS-4HhxSso648 1kFL6uvwDdpi4Fdw1iMkLLPPsjHsD6alB',
  '1S4TvXmCGuygs95_wUZ0jcpqslP9W8Q5p 1JUMW2Qr1lYDXNP-6CIVAwNoJu_aRpGaP 1tMsY-LeRujxw85N6V4EuhYhI-p1FmT4I 1HOdpHpoKMKgsXSbI_U8qrG0_AtgS03BZ',
  '1LOYBFapNGtNXk7dOawVdiQqkilryhYi3 1NgeTcDSq8SjrZpjbV8zikpJndPpioLEH 11M3fL2j3624yL5PMkmXm3LozDfYwp9sb 17MhUaaUVbJnpnrEXlYJkMuijdl3Ynqpn',
]
export const memories: Memory[] = foto.flatMap((baris, b) => baris.split(' ').map((id, n) => ({
  image: `https://drive.google.com/thumbnail?id=${id}&sz=w1000`,
  caption: `${NAMA[b]} #${n + 1}`,
  month: b + 1,
})))