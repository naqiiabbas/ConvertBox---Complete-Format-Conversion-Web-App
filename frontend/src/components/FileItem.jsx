import React, { useState } from 'react';
import { File, X, ChevronDown, CheckCircle, Clock, Loader2, Play, Image as ImageIcon, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FileItem = ({ file, onRemove, onFormatChange, onConvert, isCompression }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Helper to determine icon based on type
    const getIcon = () => {
        if (file.type && file.type.includes('image')) return <ImageIcon className="w-6 h-6 text-blue-500" />;
        if (file.type && file.type.includes('audio')) return <Music className="w-6 h-6 text-orange-500" />;
        if (file.type && file.type.includes('video')) return <Play className="w-6 h-6 text-red-500" />;
        return <File className="w-6 h-6 text-gray-400" />;
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 mb-3"
        >
            <div className="p-2 bg-gray-50 rounded-lg">
                {getIcon()}
            </div>

            <div className="flex-1 text-left">
                <h3 className="font-medium text-gray-900 truncate max-w-[200px] md:max-w-md">{file.name}</h3>
                <p className="text-sm text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>

            {/* Status or Controls */}
            {file.status === 'done' ? (
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-green-500">
                        <span className="font-medium">Done</span>
                        <CheckCircle className="w-5 h-5" />
                    </div>

                    {file.downloadUrl && (
                        <a
                            href={file.downloadUrl}
                            download={file.downloadName || "converted_file"}
                            className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                            Download
                        </a>
                    )}
                </div>
            ) : (file.status === 'converting' || file.status === 'uploading' || file.status === 'processing') ? (
                <div className="flex-1 max-w-[200px]">
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-[#6366f1]"
                            initial={{ width: "0%" }}
                            animate={{ width: `${file.progress || 0}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                        <p className="text-xs text-[#6366f1] font-medium capitalize">{file.status}...</p>
                        <p className="text-xs text-gray-500">{Math.round(file.progress || 0)}%</p>
                    </div>
                    {file.message && <p className="text-[10px] text-gray-400 truncate">{file.message}</p>}
                </div>
            ) : file.status === 'error' ? (
                <div className="flex flex-col items-end gap-1 text-red-500">
                    <div className="flex items-center gap-2">
                        <span className="font-medium">Failed</span>
                        <X className="w-5 h-5" />
                    </div>
                    {file.message && <span className="text-xs text-red-400 max-w-[150px] truncate">{file.message}</span>}
                </div>
            ) : (
                <div className="flex items-center gap-4">
                    {!isCompression && (
                        <>
                            <div className="text-sm text-gray-500">Convert to</div>
                            <div className="relative">
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-md text-sm font-medium transition-colors"
                                >
                                    {file.targetFormat || "..."}
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 z-20 py-1"
                                        >
                                            {['JPG', 'PNG', 'WEBP', 'PDF', 'MP3'].map(fmt => (
                                                <button
                                                    key={fmt}
                                                    onClick={() => {
                                                        onFormatChange(file.id, fmt);
                                                        setIsOpen(false);
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-gray-700"
                                                >
                                                    {fmt}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </>
                    )}

                    <button
                        onClick={() => onRemove(file.id)}
                        className="text-gray-300 hover:text-gray-500 p-1"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            )}
        </motion.div>
    );
};

export default FileItem;
