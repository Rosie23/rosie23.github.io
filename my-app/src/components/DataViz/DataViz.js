import React, { useState, useEffect } from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import r from 'react-syntax-highlighter/dist/esm/languages/prism/r';
import { VISUALIZATIONS } from '../../content/dataviz-code';
import './DataViz.css';

// Register the R language
SyntaxHighlighter.registerLanguage('r', r);

const DataViz = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [copied, setCopied] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const changeImage = (index) => {
        setSelectedImage(index);
        setCopied(false);
    };

    const copyCode = () => {
        const codeToCopy = VISUALIZATIONS[selectedImage].code;
        navigator.clipboard.writeText(codeToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const openModal = () => {
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = 'unset';
    };

    const goToPrevious = () => {
        setSelectedImage((prev) => 
            prev === 0 ? VISUALIZATIONS.length - 1 : prev - 1
        );
    };

    const goToNext = () => {
        setSelectedImage((prev) => 
            prev === VISUALIZATIONS.length - 1 ? 0 : prev + 1
        );
    };

    // Cleanup effect to restore body scroll when component unmounts
    useEffect(() => {
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    // Handle escape key to close modal
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isModalOpen) {
                closeModal();
            }
        };
        
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isModalOpen]);

    return (
        <div className="container mx-auto">
            <div className="page-header">
                <h1 className="page-title">DataViz Gallery</h1>
                <p className="page-description">
                Here's my collection of data visualizations made for TidyTuesday! 📊.
                TidyTuesday is a weekly data visualization challenge where R enthusiasts (like me!) showcase their skills and share creative visualizations with the data community.
                </p>
                    </div>
        <div className="gallery-container">
                <div className="thumbnail-column">
                    {VISUALIZATIONS.map((viz, index) => (
                        <img 
                            key={index}
                            src={viz.src}
                            className={`thumbnail ${index === selectedImage ? 'selected' : ''}`}
                            onClick={() => changeImage(index)}
                            alt={viz.alt}
                        />
                    ))}
                </div>

                <div className="main-content">
                    <div className="main-image-container">
                        <div className="relative" onClick={openModal}>
                            <img 
                                src={VISUALIZATIONS[selectedImage].src}
                                className="main-image clickable"
                                alt={VISUALIZATIONS[selectedImage].alt}
                                title="Click to enlarge"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-[20px] opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
                                <span className="text-white font-semibold">Click to enlarge</span>
                            </div>
                        </div>
                    </div>

                    <div className="code-container">
                        <div className="code-header">
                            <span className="code-title">R Code</span>
                            <div className="flex items-center gap-3">
                                <button 
                                    onClick={copyCode}
                                    className="text-white text-sm hover:text-gray-300"
                                >
                                    {copied ? 'Copied!' : 'Copy Code'}
                                </button>
                                <div className="code-dots">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                            </div>
                        </div>
                        <div className="code-content">
                            <SyntaxHighlighter 
                                language="r"
                                style={vscDarkPlus}
                                customStyle={{
                                    background: 'transparent',
                                    padding: 0,
                                    margin: 0
                                }}
                            >
                                {VISUALIZATIONS[selectedImage].code}
                            </SyntaxHighlighter>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Modal */}
            {isModalOpen && (
                <div 
                    className="image-modal"
                    onClick={closeModal}
                >
                    <div className="modal-content">
                        <img 
                            src={VISUALIZATIONS[selectedImage].src}
                            alt={VISUALIZATIONS[selectedImage].alt}
                            className="modal-image"
                            onClick={(e) => e.stopPropagation()}
                        />
                        
                        {/* Navigation Buttons */}
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPrevious();
                            }}
                            className="modal-nav-button modal-prev-button"
                            title="Previous image"
                        >
                            ‹
                        </button>
                        
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                goToNext();
                            }}
                            className="modal-nav-button modal-next-button"
                            title="Next image"
                        >
                            ›
                        </button>
                        
                        {/* Close Button */}
                        <button 
                            onClick={closeModal}
                            className="modal-close-button"
                        >
                            ×
                        </button>
                        
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataViz;