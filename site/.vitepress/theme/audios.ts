// Áudio de cada lição do Pimsleur no Google Drive.
// O tocador com ±15 s só lê arquivos compartilhados com «qualquer pessoa com o link».
// Se o arquivo for privado, aparece o tocador do próprio Drive.
const ids: Record<number, string> = {
  1: '1rpcgJsqUeWOZlOCxJ5TCIjXo6QPRSaEb',
  2: '1aEZQKpl6n9IBaA3L8UmhX_mKIESFxPUP',
  3: '1qDdmNo5VwTRh0fULuakZUtNVhxYlIW-1',
  4: '1SUTb8gTYR9T4IYy8J8_0RcAleRB3y-7x',
  5: '1VlXol28176ljnDTq-31KvpT6O2BVKXMo',
  6: '1C-tvItRfSsXy0cmDhfg-agIwQuVP9KtU',
  7: '1eqsi56rhy03ZB7naK14M1RG-SnLbpwsd',
  8: '1t7XVkX1D9xFM34wxhm-ERiKKSfXDhMa8',
  9: '1tQ64v1FE88W9M4PtECR9wSfHanf9niVv',
  10: '1lerGDNAGFU_RJMsT2x-QP5UtYxRSB3wN',
  11: '1VvvqhdwzGRRnyhOgnjfmwFC7dnGc8S9R',
  12: '1iT85P6U3ElG-f-3xrngqvMZrhG1GI53l',
  13: '1GSieg433kYcLkITAxVqjvasdZ7AwBpLl',
  14: '16SGPZLFTe2wbq_fA1GJbfN6HG6oljFl2',
  15: '1aNMba0DnD4MdzRekRvwIeIwiplKRShsQ',
  16: '1g4uSVPqS16GBhdLDdX2oHeACU2UTIcm9',
  17: '1FVI3L_ryyTg3kuOlN-lLC9dUS1gDpimp',
  18: '1S3iT1YIRGrr2dU9Fb0mb5GtNJUG53UcM',
  19: '1yL2UaNeVaH_hy2uhE6GtVKFo-uLJnhtl',
  20: '1nr9447CkuFygcQ8PGi9K-LFp-hfLegfT',
  21: '1Yl4brtLU9bXip2ctI43NIg5MjcA4xz-7',
  22: '1FD82XSw8KEG-9IgjjbLLwMLn1gPED60e',
  23: '1Zg8Lfivc2Kb7jbY3VuIKPT9flqXiWgme',
  24: '1o9_R6aYEkqXbiIaCdl_cT7ICf4ZByYia',
  25: '13VWNqVtz1Q0jN4dSxJkvKynJ9-sI-xp6',
  26: '1IQHptkoT5M5CGY8DPSxEhtIvBla4lt3o',
  27: '1U28Jps3QJAVrcQJGvj-0cluKGn5cyiow',
  28: '1RKBa0xGinuFY-JStOqUHj0DpaII1X0Vq',
  29: '1W37Z91eGpsercQ1O3Gyaf-UcWW5evI5l',
  30: '1YgUW0s17eQa63j9uBZcIDb4G3wQyS6qZ'
}

export function audioDaLicao(n: number) {
  const id = ids[n]
  return id
    ? {
        url: `https://drive.usercontent.google.com/download?id=${id}&export=download`,
        previa: `https://drive.google.com/file/d/${id}/preview`,
        drive: `https://drive.google.com/file/d/${id}/view`
      }
    : null
}
