import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FileItem from '../components/FileItem';
import PricingModal from '../components/PricingModal';
import { Cloud, Upload, Plus, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ConversionPage = () => {
    const { type } = useParams();
    const [files, setFiles] = useState([]);
    const [showPricing, setShowPricing] = useState(false);

    // Parse conversion type (e.g. "pdf-to-word" -> from: PDF, to: Word)
    const isYoutube = type?.includes('youtube');
    const isCompression = type?.includes('compress');

    let fromLabel = 'File';
    let toLabel = 'Converter';
    let targetFormatName = null;

    if (type) {
        if (isYoutube) {
            fromLabel = 'YouTube';
            toLabel = 'MP3';
            targetFormatName = 'mp3';
        } else if (isCompression) {
            fromLabel = 'Compress';
            toLabel = type.split('-')[1].toUpperCase();
            targetFormatName = type.split('-')[1];
        } else {
            const parts = type.split('-to-');
            if (parts.length === 2) {
                fromLabel = parts[0].toUpperCase();
                toLabel = parts[1].toUpperCase();
                targetFormatName = parts[1];
            }
        }
    }

    const conversionLabel = type ? (isCompression ? `${fromLabel} ${toLabel}` : `${fromLabel} to ${toLabel}`) : 'File Converter';

    const fileInputRef = useRef(null);

    const handleFileSelect = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        const newFileObjects = selectedFiles.map((file, index) => ({
            id: Date.now() + index,
            fileObj: file,
            name: file.name,
            size: file.size,
            type: file.type,
            status: 'idle',
            progress: 0,
            targetFormat: targetFormatName // Pre-fill format if route present
        }));
        setFiles(prev => [...prev, ...newFileObjects]);
        e.target.value = null;
    };

    const handleRemove = (id) => {
        setFiles(files.filter(f => f.id !== id));
    };

    const handleFormatChange = (id, format) => {
        setFiles(files.map(f => f.id === id ? { ...f, targetFormat: format } : f));
    };

    const [urlInput, setUrlInput] = useState('');

    const pollStatus = async (jobId, fileId) => {
        const interval = setInterval(async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/status/${jobId}`);
                const data = response.data;

                setFiles(prev => prev.map(f => {
                    if (f.id === fileId) {
                        // Map backend progress (0-100) to our state
                        // If backend is processing, we show it
                        return {
                            ...f,
                            status: data.status,
                            progress: data.progress,
                            message: data.message,
                            downloadUrl: data.result_url ? `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}${data.result_url}` : null,
                            downloadName: data.download_name || f.name.replace(/\.[^/.]+$/, "") + "." + f.targetFormat
                        };
                    }
                    return f;
                }));

                if (data.status === 'done' || data.status === 'error') {
                    clearInterval(interval);
                }

            } catch (error) {
                console.error("Polling error", error);
                // Don't clear immediately, network blip?
            }
        }, 800);
    };

    const handleConvertAll = async () => {
        if (isYoutube) {
            if (!urlInput) {
                alert("Please enter a YouTube URL");
                return;
            }

            const id = Date.now();
            setFiles([{
                id,
                name: urlInput,
                status: 'converting',
                targetFormat: 'mp3',
                type: 'video/youtube',
                size: 0,
                progress: 0
            }]);

            try {
                const formData = new FormData();
                formData.append('url', urlInput);
                formData.append('target_format', 'mp3');

                const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/convert`, formData);
                const jobId = response.data.job_id;

                pollStatus(jobId, id);

            } catch (error) {
                console.error(error);
                alert("Failed to convert YouTube video: " + (error.response?.data?.detail || error.message));
                setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'error', message: error.message } : f));
            }
            return;
        }

        const filesToConvert = files.filter(f => f.status === 'idle' && f.targetFormat);

        if (filesToConvert.length === 0) {
            alert("Please select a target format for your files.");
            return;
        }

        // Set initial uploading state
        setFiles(prev => prev.map(f =>
            filesToConvert.some(fc => fc.id === f.id)
                ? { ...f, status: 'uploading', progress: 0 }
                : f
        ));

        for (const fileItem of filesToConvert) {
            try {
                const formData = new FormData();
                formData.append('file', fileItem.fileObj);
                formData.append('target_format', fileItem.targetFormat.toLowerCase());

                if (isCompression) {
                    formData.set('target_format', `compress-${fileItem.targetFormat.toLowerCase()}`);
                }

                const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/convert`, formData, {
                    onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        setFiles(prev => prev.map(f =>
                            f.id === fileItem.id ? { ...f, status: 'uploading', progress: percentCompleted } : f
                        ));
                    }
                });

                const jobId = response.data.job_id;

                // Immediately switch to processing logic (polling)
                pollStatus(jobId, fileItem.id);

            } catch (error) {
                console.error("Error converting file:", error);
                setFiles(prev => prev.map(f => f.id === fileItem.id ? { ...f, status: 'error', message: error.message } : f));
            }
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
            <Navbar onOpenPricing={() => setShowPricing(true)} />
            <PricingModal isOpen={showPricing} onClose={() => setShowPricing(false)} />

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
            />

            <main className="flex flex-col items-center mt-12 md:mt-20 px-6 text-center max-w-7xl mx-auto flex-grow w-full">
                <div className="w-full text-left mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Tools
                    </Link>
                </div>

                <AnimatePresence mode="wait">
                    {files.length === 0 ? (
                        <motion.div
                            key="hero"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex flex-col items-center w-full"
                        >
                            <motion.h1
                                className="text-4xl md:text-5xl font-semibold tracking-tight mb-4 capitalize"
                            >
                                {conversionLabel}
                            </motion.h1>

                            <p className="text-gray-500 max-w-2xl text-lg leading-relaxed mb-12">
                                {isYoutube
                                    ? "Paste a YouTube link below to extract audio."
                                    : "Fast, free, and secure online converter. Drag & drop your files to start."}
                            </p>

                            {isYoutube ? (
                                <div className="w-full max-w-2xl flex flex-col gap-4">
                                    <input
                                        type="text"
                                        placeholder="Paste YouTube URL here..."
                                        value={urlInput}
                                        onChange={(e) => setUrlInput(e.target.value)}
                                        className="w-full p-4 rounded-xl border-2 border-gray-200 text-lg focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                                    />
                                    <button
                                        onClick={handleConvertAll}
                                        className="bg-[#6366f1] text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-100"
                                    >
                                        Convert to MP3
                                    </button>
                                </div>
                            ) : (
                                <div
                                    onClick={handleFileSelect}
                                    className="w-full max-w-4xl group relative aspect-[3/1] min-h-[250px] border-2 border-dashed border-[#c7d2fe] rounded-[32px] bg-[#f8faff] hover:bg-[#eff4ff] transition-colors cursor-pointer flex flex-col items-center justify-center overflow-hidden"
                                >
                                    <div className="absolute inset-0 m-1 rounded-[28px] pointer-events-none"></div>

                                    <div className="flex flex-col items-center gap-4 z-10">
                                        <div className="p-4 bg-white rounded-full shadow-sm">
                                            <Cloud className="w-10 h-10 text-[#6366f1] stroke-1" />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[#6366f1] text-xl font-medium">Click to upload files</p>
                                            <p className="text-gray-400 text-sm">or drag and drop here</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-4xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-medium">Your Files</h2>
                                <button onClick={() => setFiles([])} className="text-sm text-red-500 hover:text-red-600">
                                    Clear all
                                </button>
                            </div>

                            <div className="flex flex-col gap-2 mb-8">
                                {files.map(file => (
                                    <FileItem
                                        key={file.id}
                                        file={file}
                                        onRemove={handleRemove}
                                        onFormatChange={handleFormatChange}
                                        isCompression={isCompression}
                                    />
                                ))}
                            </div>

                            <div className="flex flex-col md:flex-row justify-between items-center bg-[#f9fafb] p-6 rounded-2xl gap-4">
                                <button
                                    onClick={handleFileSelect}
                                    className="flex items-center gap-2 text-gray-600 hover:text-black font-medium"
                                >
                                    <Plus className="w-5 h-5" />
                                    Add more files
                                </button>

                                <button
                                    onClick={handleConvertAll}
                                    className="bg-[#6366f1] text-white px-8 py-3 rounded-xl font-medium text-lg hover:bg-indigo-600 transition-colors shadow-sm shadow-indigo-100"
                                >
                                    {isCompression ? 'Compress Now' : 'Convert Now'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default ConversionPage;
