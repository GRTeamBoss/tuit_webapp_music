import { getQuery } from 'h3'
import ytdl from '@distube/ytdl-core';
import youtubedl from 'youtube-dl-exec'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const url: string = query.url?.toString()
  const videoInfo = await ytdl.getInfo(url)
  const resultData = await downloadVideo(videoInfo)
  const result = await mp4tomp3(resultData)

  async function downloadVideo(videoInfo): Promise<Buffer> {
    const buffers: Buffer[] = [];
    const stream = ytdl.downloadFromInfo(videoInfo, { quality: 'highestaudio' });
    return new Promise((resolve, reject) => {
      stream.on('data', (chunk: Buffer) => {
        buffers.push(chunk);
      });
      stream.on('end', () => {
        resolve(Buffer.concat(buffers));
      });
      stream.on('error', (err) => {
        reject(err);
      });
    });
  }

  async function mp4tomp3(videoData) {
    return new Promise((resolve, reject) => {
      const mp3Buffer = spawn(ffmpegbinary!, [
        '-loglevel', 'error',
        '-i', 'pipe:0',
        '-vn',
        '-f', 'mp3',
        '-ab', '192k',
        'pipe:1'
      ], {})
      const chunks: Buffer[] = []
      mp3Buffer.stdout.on('data', chunk => chunks.push(chunk))
      mp3Buffer.stderr.on('data', (err) => {
        console.error('ffmpeg stderr:', err.toString())
      })
      mp3Buffer.on('close', code => {
        if (code === 0) {
          resolve(Buffer.concat(chunks))
        } else {
          reject(new Error(`ffmpeg exited with code ${code}`))
        }
      })
      mp3Buffer.stdin.write(result.stdout)
      mp3Buffer.stdin.end()
    })
  }

  // setHeader(event, 'Content-Type', 'audio/mpeg')
  // setHeader(event, 'Content-Disposition', 'inline; filename="audio.mp3"')

  return resultData
})


// https://www.youtube.com/watch?v=MKlQMS1ZRbk