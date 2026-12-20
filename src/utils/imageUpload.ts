export interface ProcessedImage {
  dataUrl: string
  fileName: string
  width: number
  height: number
  sizeKb: number
}

/**
 * 将用户本地上传的图片通过 Canvas 压缩并归一化，兼顾画廊级清晰度与轻量体积。
 */
export async function processUploadedImage(
  file: File,
  maxWidth = 1800,
  quality = 0.86
): Promise<ProcessedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片文件失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('解析图片格式失败'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const targetW = Math.round(img.width * scale)
        const targetH = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = targetW
        canvas.height = targetH
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('浏览器 Canvas 上下文不可用'))
          return
        }
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, targetW, targetH)
        ctx.drawImage(img, 0, 0, targetW, targetH)

        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        const baseName = file.name
          .replace(/\.[^.]+$/, '')
          .replace(/[^a-zA-Z0-9_-]/g, '-')
          .toLowerCase()
          .slice(0, 32) || 'work'
        const fileName = `${baseName}-${Date.now().toString(36)}.jpg`
        const sizeKb = Math.round((dataUrl.length * 3) / 4 / 1024)

        resolve({
          dataUrl,
          fileName,
          width: targetW,
          height: targetH,
          sizeKb,
        })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}
