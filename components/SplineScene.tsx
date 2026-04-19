"use client";

import { Suspense, lazy, useState } from 'react';
import type { Application } from '@splinetool/runtime';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
    /** URL to the Spline scene (.splinecode file) */
    scene: string;
    /** CSS class to apply to the Spline canvas */
    className?: string;
    /** Callback fired when the scene finishes loading */
    onLoad?: (app: Application) => void;
}

/**
 * A lazy-loaded Spline scene component with loading state handling.
 */
export function SplineScene({ scene, className, onLoad }: SplineSceneProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    const handleLoad = (app: Application) => {
        setIsLoaded(true);
        if (onLoad) onLoad(app);
    };

    return (
        <div className={`relative w-full h-full ${className || ""}`}>
            <Suspense
                fallback={null}
            >
                <Spline 
                    scene={scene} 
                    onLoad={handleLoad} 
                    style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 1s ease' }}
                />
            </Suspense>
            
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-transparent">
                     {/* Minimal loader */}
                     <div className="w-8 h-8 border-2 border-brand-sea/20 border-t-brand-sea rounded-full animate-spin" />
                </div>
            )}
        </div>
    );
}
