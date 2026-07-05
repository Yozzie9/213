import { useEffect, useRef } from 'react'

const vertexShader = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const fragmentShader = `
precision mediump float;

uniform sampler2D uCurrent;
uniform vec2 uUvScale;
varying vec2 vUv;

vec4 removeBackground(vec4 source) {
  vec3 color = source.rgb;
  float highestChannel = max(color.r, max(color.g, color.b));

  // The source uses a near-black stage. Key only the darkest range so the
  // subject remains intact while the site's galaxy can show through.
  float key = 1.0 - smoothstep(0.018, 0.11, highestChannel);
  float alpha = 1.0 - key;

  // Reconstruct antialiased edges against a black source to prevent dark halos.
  vec3 reconstructed = clamp(color / max(alpha, 0.08), 0.0, 1.0);
  color = mix(color, reconstructed, smoothstep(0.08, 0.82, key));

  return vec4(color, alpha);
}

void main() {
  vec2 uv = (vUv - 0.5) * uUvScale + 0.5;
  vec4 currentFrame = removeBackground(texture2D(uCurrent, uv));
  gl_FragColor = currentFrame;
}
`

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

function createVideo(src) {
  const video = document.createElement('video')
  video.src = src
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
  video.loop = true
  video.preload = 'auto'
  video.crossOrigin = 'anonymous'
  return video
}

function createTexture(gl) {
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]))
  return texture
}

export default function ChromaKeyVideo({ src, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    })

    if (!gl) return undefined

    const program = gl.createProgram()
    const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader)
    const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader)
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const position = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const currentTexture = createTexture(gl)
    const scaleLocation = gl.getUniformLocation(program, 'uUvScale')
    gl.uniform1i(gl.getUniformLocation(program, 'uCurrent'), 0)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    const video = createVideo(src)
    let animationFrame = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio))
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    const upload = () => {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, currentTexture)
      if (video.readyState >= 2) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)
      }
    }

    const render = () => {
      resize()
      upload()

      const videoAspect = video.videoWidth && video.videoHeight
        ? video.videoWidth / video.videoHeight
        : 16 / 9
      const canvasAspect = canvas.width / canvas.height
      gl.uniform2f(
        scaleLocation,
        Math.min(1, canvasAspect / videoAspect),
        Math.min(1, videoAspect / canvasAspect),
      )
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      animationFrame = requestAnimationFrame(render)
    }

    const start = () => video.play().catch(() => {})
    video.addEventListener('canplay', start, { once: true })
    start()
    render()

    return () => {
      cancelAnimationFrame(animationFrame)
      video.pause()
      video.removeAttribute('src')
      video.load()
      gl.deleteTexture(currentTexture)
      gl.deleteBuffer(buffer)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      gl.deleteProgram(program)
    }
  }, [src])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
