import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Terminal, Code, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const ApiPage = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 mt-12 md:mt-20 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">ConvertBox API</h1>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        Integrate our powerful conversion engine directly into your applications.
                    </p>
                </motion.div>

                <div className="bg-[#1e1e1e] rounded-2xl p-8 max-w-4xl mx-auto shadow-2xl overflow-hidden font-mono text-sm mb-16">
                    <div className="flex gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>

                    <div className="text-gray-400"># Convert a file using cURL</div>
                    <div className="mt-2 text-white break-all">
                        <span className="text-purple-400">curl</span> -X POST https://api.convertbox.com/v1/convert \<br />
                        &nbsp;&nbsp;-H <span className="text-green-400">"Authorization: Bearer YOUR_API_KEY"</span> \<br />
                        &nbsp;&nbsp;-F <span className="text-green-400">"file=@document.pdf"</span> \<br />
                        &nbsp;&nbsp;-F <span className="text-green-400">"target=docx"</span>
                    </div>

                    <div className="mt-8 text-gray-400"># Response</div>
                    <div className="mt-2 text-green-300">
                        {`{
  "status": "success",
  "job_id": "conv_123abc...",
  "download_url": "https://api.convertbox.com/dl/conv_123abc.docx"
}`}
                    </div>
                </div>

                <div className="text-center">
                    <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-black transition-colors">
                        Read Full Documentation (Coming Soon)
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ApiPage;
