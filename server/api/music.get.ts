import { getQuery } from 'h3'
import ytdlCore from '@distube/ytdl-core'
import youtubedl from 'youtube-dl-exec'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const url: string = query.url?.toString()
  const music = await ytdlCore.getInfo(url?.toString())
  // const result = await mp4ToMp3(resultData)

  async function downloadVideo(): Promise<Buffer> {
    const result = await youtubedl(url?.toString(), { extractAudio: true, audioFormat: 'm4a', output: '-'})
    return Buffer.from(result)
  }

  return {
    music: music
  }
})
