"use client"

import { useRef } from "react"
import Webcam from "react-webcam"

export default function CameraCapture({ onCapture }: any) {

  const webcamRef = useRef<Webcam>(null)

  const capture = () => {
    const image = webcamRef.current?.getScreenshot()
    if (image) {
      onCapture(image)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">

      <Webcam
        ref={webcamRef}
        screenshotFormat="image/png"
        className="rounded-xl w-[400px]"
      />

      <button
        onClick={capture}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Capture Waste Image
      </button>

    </div>
  )
}