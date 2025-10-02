import React, { useState, useRef } from 'react';
import { IonContent } from "@ionic/react";
import { Media } from '@capacitor-community/media';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';

import logo from "../img/logo.png";
import frame1 from "../img/frame-1.png";
import frame2 from "../img/frame-2.png";
import frame3 from "../img/frame-3.png";
import frame4 from "../img/frame-4.png";
import frame5 from "../img/frame-5.png";
import frame6 from "../img/frame-6.png";

const PhotoFrame: React.FC = () => {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const frames = [frame1, frame2, frame3, frame4, frame5, frame6];

    const handleCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageSrc(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const downloadImage = async () => {
        if (canvasRef.current && imageSrc) {
            const ctx = canvasRef.current.getContext('2d');
            const frameImage = new Image();
            const capturedImage = new Image();

            frameImage.src = frames[currentFrameIndex];
            capturedImage.src = imageSrc;

            try {
                await Promise.all([
                    new Promise<void>((resolve) => {
                        capturedImage.onload = () => resolve();
                    }),
                    new Promise<void>((resolve) => {
                        frameImage.onload = () => resolve();
                    }),
                ]);

                canvasRef.current!.width = 1080;
                canvasRef.current!.height = 1080;

                ctx?.drawImage(capturedImage, 0, 0, 1080, 1080);
                ctx?.drawImage(frameImage, 0, 0, 1080, 1080);

                const dataUrl = canvasRef.current.toDataURL('image/jpeg');

                // Save image using Media API
                if (Media.savePhoto) {
                    await Media.savePhoto({
                        path: dataUrl,
                        fileName: `famosa-frame-${Date.now()}.jpg`,
                        albumIdentifier: (await Media.getAlbums()).albums[0].identifier
                    });
                } else {
                    throw new Error('Album identifier required');
                }

                alert('Image saved to your photos!');
            } catch (error) {
                console.error('Error saving image:', error);
                alert('Failed to save image. Please try again.');
            }
        }
    };

    const changeFrame = () => {
        setCurrentFrameIndex((prevIndex) => (prevIndex + 1) % frames.length);
    };

    const shareImage = async () => {
        if (canvasRef.current && imageSrc) {
            const ctx = canvasRef.current.getContext('2d');
            const frameImage = new Image();
            const capturedImage = new Image();

            frameImage.src = frames[currentFrameIndex];
            capturedImage.src = imageSrc;

            await Promise.all([
                new Promise<void>((resolve) => {
                    capturedImage.onload = () => resolve();
                }),
                new Promise<void>((resolve) => {
                    frameImage.onload = () => resolve();
                }),
            ]);

            canvasRef.current!.width = 1080;
            canvasRef.current!.height = 1080;

            ctx?.drawImage(capturedImage, 0, 0, 1080, 1080);
            ctx?.drawImage(frameImage, 0, 0, 1080, 1080);

            const dataUrl = canvasRef.current.toDataURL('image/jpeg');
            
            try {
                // First save the image temporarily
                const fileName = `famosa-frame-${Date.now()}.jpg`;
                const base64Data = dataUrl.split(',')[1];
                
                const savedFile = await Filesystem.writeFile({
                    path: fileName,
                    data: base64Data,
                    directory: Directory.Cache,
                });

                // Then share the saved file
                await Share.share({
                    title: 'Check out my Famosa frame!',
                    text: 'Here is my framed photo.',
                    files: [savedFile.uri],
                });

                // Clean up - delete the temporary file
                await Filesystem.deleteFile({
                    path: fileName,
                    directory: Directory.Cache
                });
            } catch (error) {
                console.error('Error sharing:', error);
                // alert('Failed to share image. Please try again.');
            }
        }
    };

    const handleFileOpen = () => {
        if (fileInputRef.current) {
            fileInputRef.current?.click()
        }
    }

    return (
        <IonContent fullscreen>
            <main>
                <nav>
                    <img src={logo} alt="Famosa" />
                </nav>
                <h1>Frame Your Moments</h1>
                <p>Take a picture and add a fun frame to it!</p>
                <div className="photo-frame">
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleCapture}
                        style={{ display: 'none' }}
                    />
                    <button className="framed-button" onClick={handleFileOpen}>
                        <i className="fa-solid fa-camera"></i>Take Picture
                    </button>

                    {imageSrc && (
                        <div className="framed-photo">
                            <button onClick={changeFrame}><i className="fa-solid fa-sparkles"></i>Change Frame</button>
                            <img src={imageSrc} alt="Captured" className="cropped" />
                            <img src={frames[currentFrameIndex]} alt="Frame" className="frame" />
                        </div>
                    )}
                </div>
                <div className="frame-actions">
                    <button onClick={downloadImage}><i className="fa-solid fa-arrow-down-to-line"></i>Download</button>
                    <button onClick={shareImage}><i className="fa-solid fa-arrow-up-from-bracket"></i>Share</button>
                </div>
                <p>Share your framed moments with friends and family!</p>
                <canvas ref={canvasRef} style={{ display: 'none' }} />
            </main>
        </IonContent>
    );
};

export default PhotoFrame;
