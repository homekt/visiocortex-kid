import React, { useMemo, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playPopSound, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

interface Point {
  x: number; // 0..100
  y: number; // 0..100
}

interface PathDef {
  pet: ArtItemId;
  points: Point[];
}

const PATHS_BY_AGE: Record<AgeLevel, PathDef[]> = {
  1: [
    { pet: 'dog', points: [{ x: 15, y: 50 }, { x: 38, y: 50 }, { x: 62, y: 50 }, { x: 85, y: 50 }] },
    { pet: 'bunny', points: [{ x: 15, y: 65 }, { x: 38, y: 45 }, { x: 62, y: 45 }, { x: 85, y: 65 }] },
    { pet: 'cat', points: [{ x: 15, y: 35 }, { x: 38, y: 55 }, { x: 62, y: 55 }, { x: 85, y: 35 }] },
  ],
  2: [
    { pet: 'dog', points: [{ x: 14, y: 70 }, { x: 32, y: 30 }, { x: 52, y: 70 }, { x: 70, y: 30 }, { x: 86, y: 55 }] },
    { pet: 'bunny', points: [{ x: 14, y: 30 }, { x: 34, y: 72 }, { x: 54, y: 28 }, { x: 72, y: 72 }, { x: 86, y: 45 }] },
    { pet: 'frog', points: [{ x: 14, y: 55 }, { x: 30, y: 25 }, { x: 50, y: 55 }, { x: 70, y: 80 }, { x: 86, y: 45 }] },
  ],
  3: [
    { pet: 'dog', points: [{ x: 12, y: 78 }, { x: 26, y: 25 }, { x: 42, y: 75 }, { x: 58, y: 25 }, { x: 74, y: 75 }, { x: 88, y: 35 }] },
    { pet: 'cat', points: [{ x: 12, y: 22 }, { x: 28, y: 75 }, { x: 44, y: 22 }, { x: 60, y: 75 }, { x: 75, y: 28 }, { x: 88, y: 65 }] },
    { pet: 'bunny', points: [{ x: 12, y: 50 }, { x: 26, y: 20 }, { x: 42, y: 80 }, { x: 58, y: 20 }, { x: 74, y: 80 }, { x: 88, y: 50 }] },
  ],
};

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const TracePathGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const paths = PATHS_BY_AGE[ageLevel];
  const totalRounds = paths.length;
  const tolerance = ageLevel === 1 ? 19 : ageLevel === 2 ? 15 : 12;

  const [round, setRound] = useState(0);
  const [waypointIdx, setWaypointIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [offTrack, setOffTrack] = useState(false);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const currentPath = paths[round]!;
  const petPos = currentPath.points[waypointIdx]!;

  const polylineStr = useMemo(
    () => currentPath.points.map((p) => `${p.x},${p.y}`).join(' '),
    [currentPath],
  );

  const donePolylineStr = useMemo(
    () => currentPath.points.slice(0, waypointIdx + 1).map((p) => `${p.x},${p.y}`).join(' '),
    [currentPath, waypointIdx],
  );

  const getNormalizedPoint = (clientX: number, clientY: number): Point | null => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    if (!pt) return;
    const distToPet = Math.hypot(pt.x - petPos.x, pt.y - petPos.y);
    if (distToPet <= 18) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      setOffTrack(false);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    if (!pt) return;

    const nextTarget = currentPath.points[waypointIdx + 1];
    if (!nextTarget) return;

    const distToNext = Math.hypot(pt.x - nextTarget.x, pt.y - nextTarget.y);
    const distToCurrent = Math.hypot(pt.x - petPos.x, pt.y - petPos.y);

    if (distToNext <= tolerance) {
      const updated = waypointIdx + 1;
      setWaypointIdx(updated);
      setOffTrack(false);
      playPopSound();

      if (updated >= currentPath.points.length - 1) {
        setDragging(false);
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          setTimeout(() => onComplete(3), 400);
        } else {
          setTimeout(() => {
            setWaypointIdx(0);
            setRound(nextRound);
          }, 550);
        }
      }
    } else if (distToCurrent > tolerance * 2.1 && distToNext > tolerance * 1.8) {
      if (!offTrack) {
        setOffTrack(true);
        playGentleNudge();
      }
    } else {
      setOffTrack(false);
    }
  };

  const handlePointerUp = () => {
    setDragging(false);
    setOffTrack(false);
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GhostHandHint
          mode="slide"
          label={lang === 'zh-TW' ? '按住小動物，沿著發光小路拖回家' : 'Hold & slide the pet along the path home'}
        />
      </div>

      <div
        ref={boardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-72 sm:h-88 md:h-[400px] rounded-3xl border-4 touch-none overflow-hidden shadow-inner transition-colors ${
          offTrack
            ? 'bg-amber-50 border-amber-300'
            : 'bg-gradient-to-br from-emerald-50 via-lime-50 to-sky-50 border-emerald-200'
        }`}
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Base wide road */}
          <polyline
            points={polylineStr}
            fill="none"
            stroke="#D1FAE5"
            strokeWidth={ageLevel === 1 ? '14' : ageLevel === 2 ? '11' : '9'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dashed center guide */}
          <polyline
            points={polylineStr}
            fill="none"
            stroke="#34D399"
            strokeWidth="2.4"
            strokeDasharray="3 3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Completed trail */}
          <polyline
            points={donePolylineStr}
            fill="none"
            stroke="#10B981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Waypoint stepping stones */}
        {currentPath.points.map((pt, idx) => {
          if (idx === currentPath.points.length - 1) return null;
          const passed = idx <= waypointIdx;
          const isNext = idx === waypointIdx + 1;
          return (
            <div
              key={idx}
              style={{ left: `${pt.x}%`, top: `${pt.y}%`, transform: 'translate(-50%, -50%)' }}
              className={`absolute w-6 h-6 rounded-full pointer-events-none transition-all ${
                passed
                  ? 'bg-emerald-400 scale-75'
                  : isNext
                  ? 'bg-amber-300 ring-4 ring-amber-200 animate-pulse scale-110'
                  : 'bg-white border-2 border-emerald-300'
              }`}
            />
          );
        })}

        {/* Destination House */}
        <div
          style={{
            left: `${currentPath.points[currentPath.points.length - 1]!.x}%`,
            top: `${currentPath.points[currentPath.points.length - 1]!.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute pointer-events-none"
        >
          <OriginalArt id="house" size={68} />
        </div>

        {/* Draggable Pet */}
        <div
          style={{
            left: `${petPos.x}%`,
            top: `${petPos.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          className={`absolute pointer-events-none transition-all duration-150 rounded-full p-1 ${
            dragging ? 'scale-115 drop-shadow-lg ring-4 ring-emerald-300 bg-white/80' : 'animate-float-slow'
          }`}
        >
          <OriginalArt id={currentPath.pet} size={62} />
        </div>
      </div>
    </div>
  );
};
