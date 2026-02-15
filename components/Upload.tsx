import React, { useRef, useCallback } from 'react';
import { UploadIcon } from "lucide-react";
import Button from "./ui/Button";
import { useState } from "react";
import { useOutletContext } from 'react-router';
import { PROGRESS_INCREMENT, PROGRESS_INTERVAL_MS, REDIRECT_DELAY_MS } from 'lib/constants';

interface UploadProps {
    onComplete?: (base64Data: string) => void;
}

export default function Upload({ onComplete }: UploadProps) {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const progressIntervalRef = useRef<number | null>(null);

    const { isSignedIn } = useOutletContext<AuthContext>();

    const processFile = useCallback((files: FileList | null) => {
        if (!isSignedIn || !files || files.length === 0) {
            return;
        }

        const selectedFile = files[0];
        setFile(selectedFile);
        setProgress(0);

        // Start progress simulation
        progressIntervalRef.current = window.setInterval(() => {
            setProgress((prevProgress) => {
                const newProgress = prevProgress + PROGRESS_INCREMENT;
                
                if (newProgress >= 100) {
                    // Clear interval when progress reaches 100
                    if (progressIntervalRef.current) {
                        clearInterval(progressIntervalRef.current);
                        progressIntervalRef.current = null;
                    }

                    // Read file as Base64 and call onComplete after delay
                    const reader = new FileReader();
                    reader.onload = () => {
                        const base64Data = reader.result as string;
                        // Call onComplete after REDIRECT_DELAY_MS
                        setTimeout(() => {
                            if (onComplete) {
                                onComplete(base64Data);
                            }
                        }, REDIRECT_DELAY_MS);
                    };
                    reader.readAsDataURL(selectedFile);
                    
                    return 100;
                }
                
                return newProgress;
            });
        }, PROGRESS_INTERVAL_MS);
    }, [isSignedIn, onComplete]);

    const handleDragEnter = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isSignedIn) {
            setIsDragging(true);
        }
    }, [isSignedIn]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        if (isSignedIn) {
            processFile(e.dataTransfer.files);
        }
    }, [isSignedIn, processFile]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        processFile(e.target.files);
    }, [processFile]);

    const handleClick = useCallback(() => {
        if (isSignedIn && fileInputRef.current) {
            fileInputRef.current.click();
        }
    }, [isSignedIn]);

    return (
        <div className="upload">
            {!file ? (
                <div 
                    className={`dropzone ${isDragging ? 'is-dragging' : ''}`}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={handleClick}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="drop-input"
                        accept=".jpg,.jpeg,.png"
                        disabled={!isSignedIn}
                        onChange={handleFileChange}
                    />

                    <div className="drop-content">
                        <div className="drop-icon">
                            <UploadIcon size={20} />
                        </div>
                        <p>
                            {isSignedIn ? ('Drag and drop your floor plan here, or click to select a file.') : ('Please log in to upload your floor plan.')}
                        </p>
                        <p className="help">Maximum file size 50MB</p>
                    </div>
                </div>
            ) : (
                <div className="upload-status">
                    <p>Uploading {file.name}...</p>
                    <div className="status-content">
                        <div className="status-icon">
                            {progress === 100 ? (
                                <span className="success">✓</span>
                            ) : (
                                <div className="spinner"></div>
                            )
                            }
                        </div>

                        <h3>{file.name}</h3>

                        <div className="progress">
                            <div className="bar" style={{ width: `${progress}%` }} />

                            <p className="status-text">{progress < 100 ? 'Analyzing Floor Plan...' : 'Redirecting...'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
