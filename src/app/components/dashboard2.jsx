'use client'
import React, { useState, useRef } from 'react';
import { 
  Shield, CheckCircle, FileImage, 
  Database, Activity, Wallet, Lock, 
  Share2, ArrowRight, Server, Cpu, Scan, Fingerprint
} from 'lucide-react';

// Helper to shorten long hashes (e.g., 0x1234...5678)
const truncateHash = (hash, start = 6, end = 4) => {
  if (!hash) return '';
  return `${hash.substring(0, start)}...${hash.substring(hash.length - end)}`;
};

export default function ContentAuthPro() {
  const [activeTab, setActiveTab] = useState('register');
  const [walletAddress, setWalletAddress] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [status, setStatus] = useState('idle'); 
  const [pipelineStep, setPipelineStep] = useState(0);
  const fileInputRef = useRef(null);

  // 1. STATE FOR API DATA
  const [verificationResults, setVerificationResults] = useState(null);

  const connectWallet = () => {
    setWalletAddress('0x71C...9A23');
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setStatus('idle');
      setPipelineStep(0);
      setVerificationResults(null); // Reset previous results
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setStatus('idle');
    setPipelineStep(0);
    setVerificationResults(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // 2. UPDATED LOGIC TO FETCH/SET API DATA
  const processContent = async () => {
    if (!selectedFile) return;
    setStatus('processing');
    
    // Step 1: Local SHA-256 Hashing
    setPipelineStep(1);
    await new Promise(r => setTimeout(r, 1000));
    
    // Step 2: AI Verification
    setPipelineStep(2);
    await new Promise(r => setTimeout(r, 1500));
    
    // Step 3: IPFS Pinning
    setPipelineStep(3);
    await new Promise(r => setTimeout(r, 1000));
    
    // Step 4: On-Chain Transaction & API CALL
    setPipelineStep(4);
    
    // --- START API SIMULATION ---
    try {
      // In a real scenario, replace this with: 
      // const response = await fetch('/api/verify', { method: 'POST', body: formData });
      // const data = await response.json();
      
      // Simulating network delay
      await new Promise(r => setTimeout(r, 1000));

      // Mock API Response Data
      const apiResponse = {
        score: 98.2,
        isReal: true,
        contentHash: "0x8f2a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4",
        ipfsCid: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        blockNumber: 15482931,
        timestamp: new Date().toISOString(), // e.g. "2023-10-27T10:00:00Z"
        txHash: "0xabc123..."
      };

      setVerificationResults(apiResponse);
      setStatus('complete');
    } catch (error) {
      console.error("API Error", error);
      setStatus('idle'); // or error state
    }
    // --- END API SIMULATION ---
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 selection:bg-blue-500/30 font-sans">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-500" />
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">TrustChain</h1>
              <p className="text-[10px] uppercase tracking-wider text-blue-400 font-semibold">AI Based Blockchain Verification</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block mr-2 animate-pulse"></span>
              Mainnet Active
            </div>
            <button 
              onClick={connectWallet}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all text-sm font-medium ${
                walletAddress 
                  ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
              }`}
            >
              <Wallet className="w-4 h-4" />
              {walletAddress ? walletAddress : 'Connect Wallet'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-12 max-w-6xl">
        
        {/* Hero Text */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Secure Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Provenance</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Detect deepfakes and secure content ownership using immutable blockchain records and AI forensics.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900/80 p-1.5 rounded-full border border-white/10 inline-flex relative">
            <button
              onClick={() => { setActiveTab('register'); clearSelection(); }}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative z-10 ${
                activeTab === 'register' ? 'text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Analyze & Register
            </button>
            <button
              onClick={() => { setActiveTab('verify'); clearSelection(); }}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative z-10 ${
                activeTab === 'verify' ? 'text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Verify Authenticity
            </button>
            <div 
              className={`absolute top-1.5 bottom-1.5 rounded-full bg-blue-600 transition-all duration-300 ease-out ${
                activeTab === 'verify' ? 'left-[50%] w-[calc(50%-6px)]' : 'left-1.5 w-[calc(50%-6px)]'
              }`}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Upload */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 relative overflow-hidden group min-h-[500px] flex flex-col">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <FileImage className="w-5 h-5 text-blue-400" />
              {activeTab === 'register' ? 'Upload Content' : 'Verify Content'}
            </h3>

            {!selectedFile ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 border-2 border-dashed border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center p-8 text-center group/drop"
              >
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover/drop:scale-110 transition-transform duration-300">
                  <Scan className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-lg font-medium text-white mb-2">Drag image here</p>
                <p className="text-sm text-slate-400 mb-6">or click to browse local files</p>
                <div className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-500 border border-slate-700">
                  Supports JPG, PNG, WEBP
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                <div className="relative flex-1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 mb-6">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain absolute inset-0" />
                </div>
                
                {status === 'idle' && (
                  <div className="space-y-3">
                    <button
                      onClick={processContent}
                      disabled={activeTab === 'register' && !walletAddress}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                    >
                      <Fingerprint className="w-5 h-5" />
                      {activeTab === 'register' 
                        ? (walletAddress ? 'Analyze & Register' : 'Connect Wallet to Register') 
                        : 'Verify on Blockchain'}
                    </button>
                    <button onClick={clearSelection} className="w-full py-3 text-slate-400 hover:text-white transition-colors text-sm">
                      Cancel Selection
                    </button>
                  </div>
                )}
              </div>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
          </div>

          {/* Right Column: Results & Logic */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 min-h-[500px] flex flex-col">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              Analysis Results
            </h3>

            {status === 'idle' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                <Shield className="w-16 h-16 text-slate-400 mb-4" />
                <p className="text-slate-300 font-medium">Ready to Analyze</p>
                <p className="text-sm text-slate-500 mt-2 max-w-xs">
                  Upload an image to begin the {activeTab === 'register' ? 'registration' : 'verification'} process.
                </p>
              </div>
            )}

            {/* PIPELINE VISUALIZATION */}
            {status === 'processing' && (
              <div className="flex-1 flex flex-col justify-center space-y-6">
                {[
                  { id: 1, title: 'SHA-256 Hashing', desc: 'Computing digital fingerprint', icon: Lock },
                  { id: 2, title: 'AI Forensic Analysis', desc: 'Checking deepfake artifacts', icon: Cpu },
                  { id: 3, title: 'IPFS Storage', desc: 'Decentralized content pinning', icon: Server },
                  { id: 4, title: 'Blockchain Registry', desc: 'Signing immutable transaction', icon: Database }
                ].map((step) => (
                  <div key={step.id} className={`flex items-center gap-4 transition-all duration-500 ${pipelineStep >= step.id ? 'opacity-100' : 'opacity-30'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                      pipelineStep > step.id ? 'bg-green-500/20 border-green-500 text-green-400' :
                      pipelineStep === step.id ? 'bg-blue-500/20 border-blue-500 text-blue-400 animate-pulse' :
                      'bg-slate-800 border-slate-700 text-slate-500'
                    }`}>
                      {pipelineStep > step.id ? <CheckCircle className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-white">{step.title}</h5>
                      <p className="text-xs text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. RESULTS DISPLAY (USING API DATA) */}
            {status === 'complete' && verificationResults && (
              <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Score Card */}
                <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/50 mb-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-emerald-200 font-medium">Authenticity Score</span>
                    <CheckCircle className="text-emerald-500 w-6 h-6" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    {/* Dynamic Score */}
                    <span className="text-4xl font-bold text-emerald-400">{verificationResults.score}%</span>
                    <span className="text-sm text-emerald-200/60">
                      {verificationResults.isReal ? 'Real' : 'Fake'}
                    </span>
                  </div>
                </div>

                {/* Technical Metadata - POPULATED FROM API STATE */}
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-slate-950/50 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-slate-400 mb-1 text-xs uppercase">
                      <Activity className="w-3 h-3" /> Content Hash (SHA-256)
                    </div>
                    <code className="text-xs text-indigo-300 font-mono break-all">
                      {/* Using the state variable */}
                      {truncateHash(verificationResults.contentHash, 10, 8)}
                    </code>
                  </div>

                  <div className="p-3 bg-slate-950/50 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-slate-400 mb-1 text-xs uppercase">
                      <Share2 className="w-3 h-3" /> IPFS CID
                    </div>
                    <code className="text-xs text-blue-300 font-mono break-all">
                      {/* Using the state variable */}
                      {truncateHash(verificationResults.ipfsCid, 10, 8)}
                    </code>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                     <div className="p-3 bg-slate-950/50 rounded-lg border border-white/5">
                        <div className="text-xs text-slate-400 mb-1">Block Number</div>
                        <div className="text-white font-mono">
                          #{verificationResults.blockNumber}
                        </div>
                     </div>
                     <div className="p-3 bg-slate-950/50 rounded-lg border border-white/5">
                        <div className="text-xs text-slate-400 mb-1">Timestamp</div>
                        <div className="text-white font-mono">
                          {/* Formatting the timestamp */}
                          {new Date(verificationResults.timestamp).toLocaleTimeString()}
                        </div>
                     </div>
                  </div>
                </div>

                <div className="mt-6">
                    <button className="w-full mt-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 group">
                      View on Etherscan
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}