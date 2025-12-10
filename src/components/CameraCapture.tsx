import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { VLMService } from '../services/VLMService';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { DebugLogger } from '../services/DebugLogger';

interface CameraCaptureProps {
  apiKey: string;
  onAnalysis: (analysis: SceneAnalysis) => void;
  captureInterval?: number; // in milliseconds
}

export interface CameraCaptureRef {
  triggerManualCapture: () => void;
}

export const CameraCapture = forwardRef<CameraCaptureRef, CameraCaptureProps>(
  ({ apiKey, onAnalysis, captureInterval = 30000 }, ref) => {
  const vlmServiceRef = useRef<VLMService | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    DebugLogger.info('CameraCapture', 'Initializing VLM Service');
    vlmServiceRef.current = new VLMService(apiKey);
    DebugLogger.success('CameraCapture', 'VLM Service initialized');
  }, [apiKey]);

  // Expose manual capture method to parent via ref
  useImperativeHandle(ref, () => ({
    triggerManualCapture: () => {
      DebugLogger.info('CameraCapture', 'Manual capture triggered by user');
      captureAndAnalyze();
    },
  }));

  useEffect(() => {
    // Set up video capture from camera
    const setupCamera = async () => {
      try {
        DebugLogger.info('CameraCapture', 'Requesting camera access (environment/rear)...');

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment', // Use rear camera if available
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });

        DebugLogger.success('CameraCapture', 'Camera access granted');

        if (!videoRef.current) {
          videoRef.current = document.createElement('video');
          videoRef.current.style.display = 'none';
          document.body.appendChild(videoRef.current);
          DebugLogger.info('CameraCapture', 'Video element created');
        }

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        const tracks = stream.getVideoTracks();
        if (tracks.length > 0) {
          const settings = tracks[0].getSettings();
          DebugLogger.success(
            'CameraCapture',
            `Video started: ${settings.width}x${settings.height} ${settings.facingMode || 'unknown facing'}`
          );
        }

        // Start capture interval
        startCaptureInterval();
      } catch (error) {
        DebugLogger.error('CameraCapture', `Camera access failed: ${error}`);
        // In development without camera, we could use a fallback or manual trigger
      }
    };

    setupCamera();

    return () => {
      // Cleanup
      DebugLogger.info('CameraCapture', 'Cleaning up camera resources');
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        DebugLogger.info('CameraCapture', 'Capture interval cleared');
      }
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        DebugLogger.info('CameraCapture', 'Camera stream stopped');
      }
      if (videoRef.current) {
        document.body.removeChild(videoRef.current);
        videoRef.current = null;
        DebugLogger.info('CameraCapture', 'Video element removed');
      }
    };
  }, []);

  const startCaptureInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    DebugLogger.info('CameraCapture', `Starting capture interval: ${captureInterval / 1000}s`);

    // Capture immediately on start
    captureAndAnalyze();

    // Then capture at intervals
    intervalRef.current = setInterval(() => {
      captureAndAnalyze();
    }, captureInterval);
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !vlmServiceRef.current) {
      DebugLogger.warn('CameraCapture', 'Cannot capture: video or VLM service not ready');
      return;
    }

    try {
      DebugLogger.info('CameraCapture', 'Capturing frame from camera...');
      const base64Image = captureFrame();

      if (!base64Image) {
        DebugLogger.error('CameraCapture', 'Frame capture failed - no image data');
        return;
      }

      DebugLogger.success('CameraCapture', `Frame captured (${(base64Image.length / 1024).toFixed(1)} KB)`);

      // Save the captured image for debugging
      saveImageForDebugging(base64Image);

      DebugLogger.info('CameraCapture', 'Sending to VLM for analysis...');

      const analysis = await vlmServiceRef.current.analyzeImage(base64Image);

      DebugLogger.success(
        'CameraCapture',
        `Analysis complete: ${analysis.mood}/${analysis.setting} (intensity: ${analysis.intensity})`
      );
      onAnalysis(analysis);
    } catch (error) {
      DebugLogger.error('CameraCapture', `Capture & analysis error: ${error}`);
    }
  };

  const saveImageForDebugging = (base64Image: string) => {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `capture_${timestamp}.jpg`;

      // Create a download link
      const link = document.createElement('a');
      link.href = `data:image/jpeg;base64,${base64Image}`;
      link.download = filename;
      link.click();

      DebugLogger.info('CameraCapture', `Image saved: ${filename}`);
    } catch (error) {
      DebugLogger.warn('CameraCapture', `Failed to save image: ${error}`);
    }
  };

  const captureFrame = (): string | null => {
    if (!videoRef.current) {
      DebugLogger.warn('CameraCapture', 'Cannot capture frame: no video element');
      return null;
    }

    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    if (canvas.width === 0 || canvas.height === 0) {
      DebugLogger.warn('CameraCapture', 'Cannot capture: video dimensions not ready');
      return null;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      DebugLogger.error('CameraCapture', 'Failed to get canvas 2D context');
      return null;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64 (remove data:image/jpeg;base64, prefix)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    return dataUrl.split(',')[1];
  };

  // This component doesn't render anything visible
  return null;
  }
);

CameraCapture.displayName = 'CameraCapture';
