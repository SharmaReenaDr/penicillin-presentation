'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoExportProps {
  targetRef: React.RefObject<HTMLElement | null>;
  onExportStart?: () => void;
  onExportEnd?: () => void;
}

type ExportStatus = 'idle' | 'preparing' | 'recording' | 'processing' | 'complete' | 'error';
type QualityPreset = '1080p' | '4K' | '8K';

const QUALITY_PRESETS: Record<QualityPreset, { width: number; height: number; bitrate: number; label: string }> = {
  '1080p': { width: 1920, height: 1080, bitrate: 8000000, label: 'Full HD (1080p)' },
  '4K': { width: 3840, height: 2160, bitrate: 35000000, label: '4K Ultra HD' },
  '8K': { width: 7680, height: 4320, bitrate: 100000000, label: '8K Cinema Quality' },
};

export default function VideoExport({ targetRef, onExportStart, onExportEnd }: VideoExportProps) {
  const [status, setStatus] = useState<ExportStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [showPanel, setShowPanel] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [duration, setDuration] = useState(0);
  const [selectedQuality, setSelectedQuality] = useState<QualityPreset>('4K');
  const [frameRate, setFrameRate] = useState<30 | 60>(60);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = useCallback(async () => {
    if (!targetRef.current) {
      console.error('No target element for recording');
      return;
    }

    try {
      setStatus('preparing');
      onExportStart?.();

      const quality = QUALITY_PRESETS[selectedQuality];
      
      // Request screen capture with high quality settings
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          displaySurface: 'browser',
          // Request maximum available resolution for 8K capability
          width: { ideal: quality.width, max: 7680 },
          height: { ideal: quality.height, max: 4320 },
          frameRate: { ideal: frameRate, max: 60 },
        },
        audio: false,
        // @ts-ignore - preferCurrentTab is supported in modern browsers
        preferCurrentTab: true,
      });

      // Check actual captured resolution
      const videoTrack = stream.getVideoTracks()[0];
      const settings = videoTrack.getSettings();
      console.log(`Recording at: ${settings.width}x${settings.height} @ ${settings.frameRate}fps`);

      // Determine best codec for quality
      let mimeType = 'video/webm;codecs=vp9';
      if (MediaRecorder.isTypeSupported('video/webm;codecs=av1')) {
        mimeType = 'video/webm;codecs=av1'; // AV1 offers best quality for 8K
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')) {
        mimeType = 'video/webm;codecs=vp9,opus';
      }

      // Set up MediaRecorder with high bitrate for quality
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: quality.bitrate,
      });

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        setStatus('processing');
        const blob = new Blob(chunksRef.current, { type: mimeType.split(';')[0] });
        setRecordedBlob(blob);
        setStatus('complete');
        onExportEnd?.();

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.onerror = () => {
        setStatus('error');
        stream.getTracks().forEach(track => track.stop());
        onExportEnd?.();
      };

      // Handle stream ending (user clicked stop share)
      stream.getVideoTracks()[0].onended = () => {
        if (mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(1000); // Collect data every second
      setStatus('recording');
      startTimeRef.current = Date.now();

      // Update duration timer
      timerRef.current = setInterval(() => {
        setDuration(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 1000);

    } catch (err) {
      console.error('Failed to start recording:', err);
      setStatus('error');
      onExportEnd?.();
    }
  }, [targetRef, onExportStart, onExportEnd, selectedQuality, frameRate]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, []);

  const downloadRecording = useCallback(() => {
    if (!recordedBlob) return;

    const url = URL.createObjectURL(recordedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paper-presentation-${new Date().toISOString().slice(0, 10)}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [recordedBlob]);

  const resetRecording = useCallback(() => {
    setStatus('idle');
    setRecordedBlob(null);
    setDuration(0);
    setProgress(0);
    chunksRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setShowPanel(!showPanel)}
        className={`fixed bottom-4 left-4 z-40 p-3 rounded-full shadow-lg transition-colors ${
          status === 'recording'
            ? 'bg-red-500 text-white animate-pulse'
            : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Video Export"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      </motion.button>

      {/* Export panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            className="fixed bottom-20 left-4 w-80 bg-gray-900/95 border border-green-500/30 rounded-xl shadow-2xl z-40 backdrop-blur-sm overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-green-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <h3 className="text-sm font-semibold text-green-400">Video Export</h3>
              </div>
              <button
                onClick={() => setShowPanel(false)}
                className="p-1 rounded hover:bg-gray-800 text-gray-400"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content based on status */}
            <div className="p-4">
              {status === 'idle' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-400">
                    Record your screen in stunning quality up to 8K resolution.
                  </p>
                  
                  {/* Quality Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Quality</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(Object.keys(QUALITY_PRESETS) as QualityPreset[]).map((preset) => (
                        <button
                          key={preset}
                          onClick={() => setSelectedQuality(preset)}
                          className={`px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                            selectedQuality === preset
                              ? preset === '8K'
                                ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-300 border border-purple-500/50 shadow-lg shadow-purple-500/20'
                                : 'bg-green-500/20 text-green-400 border border-green-500/50'
                              : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                          }`}
                        >
                          {preset}
                          {preset === '8K' && selectedQuality === '8K' && (
                            <span className="block text-[10px] text-purple-400 mt-0.5">Cinema</span>
                          )}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">
                      {QUALITY_PRESETS[selectedQuality].label} • {QUALITY_PRESETS[selectedQuality].width}×{QUALITY_PRESETS[selectedQuality].height}
                    </p>
                  </div>

                  {/* Frame Rate Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Frame Rate</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setFrameRate(30)}
                        className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                          frameRate === 30
                            ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                            : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        30 FPS
                      </button>
                      <button
                        onClick={() => setFrameRate(60)}
                        className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                          frameRate === 60
                            ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                            : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        60 FPS
                        <span className="block text-[10px] text-gray-500">Smooth</span>
                      </button>
                    </div>
                  </div>

                  {selectedQuality === '8K' && (
                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-xs">
                      <p className="text-purple-300">⚡ <strong>8K Mode:</strong> Requires a 4K+ display and powerful GPU. File sizes will be significantly larger.</p>
                    </div>
                  )}
                  
                  <div className="bg-gray-800/50 rounded-lg p-3 text-xs text-gray-500">
                    <p>💡 <strong>Tip:</strong> Navigate through sections during recording to create an engaging presentation.</p>
                  </div>
                  <button
                    onClick={startRecording}
                    className={`w-full py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      selectedQuality === '8K'
                        ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30'
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="6" />
                    </svg>
                    Start {selectedQuality} Recording
                  </button>
                </div>
              )}

              {status === 'preparing' && (
                <div className="text-center py-4">
                  <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-gray-400">Preparing screen capture...</p>
                  <p className="text-xs text-gray-500 mt-1">Select the browser tab to record</p>
                </div>
              )}

              {status === 'recording' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-lg font-mono text-red-400">{formatTime(duration)}</span>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Recording in progress...</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {selectedQuality} @ {frameRate}fps • Navigate through sections
                    </p>
                  </div>
                  <button
                    onClick={stopRecording}
                    className="w-full py-2.5 bg-red-500/20 text-red-400 rounded-lg font-medium hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <rect x="6" y="6" width="8" height="8" rx="1" />
                    </svg>
                    Stop Recording
                  </button>
                </div>
              )}

              {status === 'processing' && (
                <div className="text-center py-4">
                  <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-gray-400">Processing video...</p>
                </div>
              )}

              {status === 'complete' && recordedBlob && (
                <div className="space-y-4">
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center">
                    <svg className="w-10 h-10 text-green-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-green-400 font-medium">Recording Complete!</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Duration: {formatTime(duration)} • Size: {(recordedBlob.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={downloadRecording}
                      className="flex-1 py-2.5 bg-green-500/20 text-green-400 rounded-lg font-medium hover:bg-green-500/30 transition-colors flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </button>
                    <button
                      onClick={resetRecording}
                      className="px-4 py-2.5 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      New
                    </button>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="space-y-4">
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center">
                    <svg className="w-10 h-10 text-red-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <p className="text-sm text-red-400">Recording failed</p>
                    <p className="text-xs text-gray-500 mt-1">Please try again or check browser permissions</p>
                  </div>
                  <button
                    onClick={resetRecording}
                    className="w-full py-2.5 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
