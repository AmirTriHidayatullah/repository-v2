 import React, { useState, useEffect, useRef } from 'react';

 // ════════════════════════════════════════════════════════════════════════════
 // #1: BASIC OPTIMIZED IMAGE COMPONENT
 // ════════════════════════════════════════════════════════════════════════════
 
 export const OptimizedImage = ({
   src,
   alt,
   title,
   width,
   height,
   className = '',
   style = {},
   priority = false,
   placeholder = 'blur',
   onLoad,
   onError,
 }) => {
   const [imageSrc, setImageSrc] = useState(priority ? src : null);
   const [isLoaded, setIsLoaded] = useState(false);
   const [hasError, setHasError] = useState(false);
   const imgRef = useRef(null);
 
   useEffect(() => {
     if (priority) {
       setImageSrc(src);
       return;
     }
 
     const observer = new IntersectionObserver(
       (entries) => {
         entries.forEach((entry) => {
           if (entry.isIntersecting) {
             setImageSrc(src);
             observer.unobserve(entry.target);
           }
         });
       },
       {
         rootMargin: '50px',
         threshold: 0.01,
       }
     );
 
     if (imgRef.current) {
       observer.observe(imgRef.current);
     }
 
     return () => {
       if (imgRef.current) {
         observer.unobserve(imgRef.current);
       }
     };
   }, [src, priority]);
 
   const handleLoad = () => {
     setIsLoaded(true);
     onLoad?.();
   };
 
   const handleError = () => {
     setHasError(true);
     onError?.();
   };
 
   const webpSrc = imageSrc 
     ? imageSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp') 
     : null;
 
   return (
     <picture ref={imageSrc ? undefined : imgRef}>
       {imageSrc && (
         <source
           srcSet={`
             ${webpSrc}?w=400 400w,
             ${webpSrc}?w=800 800w,
             ${webpSrc}?w=1200 1200w
           `}
           sizes={`
             (max-width: 640px) 100vw,
             (max-width: 1024px) 50vw,
             33vw
           `}
           type="image/webp"
         />
       )}
 
       <img
         ref={imageSrc ? undefined : imgRef}
         src={imageSrc || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22%3E%3C/svg%3E'}
         alt={alt}
         title={title}
         width={width}
         height={height}
         loading="lazy"
         decoding="async"
         srcSet={imageSrc ? `
           ${imageSrc}?w=400 400w,
           ${imageSrc}?w=800 800w,
           ${imageSrc}?w=1200 1200w
         ` : undefined}
         sizes={`
           (max-width: 640px) 100vw,
           (max-width: 1024px) 50vw,
           33vw
         `}
         onLoad={handleLoad}
         onError={handleError}
         className={`optimized-img ${isLoaded ? 'loaded' : 'loading'} ${className}`}
         style={{
           opacity: isLoaded ? 1 : 0.5,
           transition: 'opacity 0.3s ease-in-out',
           ...style,
         }}
       />
     </picture>
   );
 };
 
 // ════════════════════════════════════════════════════════════════════════════
 // #2: HERO SECTION IMAGE (HIGH PRIORITY)
 // ════════════════════════════════════════════════════════════════════════════
 
 export const HeroImage = ({ src, alt, title }) => (
   <>
     <link rel="preload" as="image" href={src} />
     <OptimizedImage
       src={src}
       alt={alt}
       title={title}
       width={400}
       height={400}
       priority={true}
       style={{
         width: 96,
         height: 96,
         borderRadius: '50%',
         border: '3px solid #00d4b4',
         objectFit: 'cover',
       }}
     />
   </>
 );
 
 // ════════════════════════════════════════════════════════════════════════════
 // #3: PORTFOLIO CARD IMAGE
 // ════════════════════════════════════════════════════════════════════════════
 
 export const PortfolioCardImage = ({
   src,
   alt,
   title,
   projectName,
   tags = [],
 }) => {
   const [isHovered, setIsHovered] = useState(false);
 
   return (
     <div
       onMouseEnter={() => setIsHovered(true)}
       onMouseLeave={() => setIsHovered(false)}
       style={{
         position: 'relative',
         height: 220,
         overflow: 'hidden',
         borderRadius: '12px 12px 0 0',
       }}
     >
       <OptimizedImage
         src={src}
         alt={alt || `${projectName} - ${tags.join(', ')}`}
         title={title || projectName}
         width={600}
         height={400}
         priority={false}
         style={{
           width: '100%',
           height: '100%',
           objectFit: 'cover',
           filter: 'brightness(0.75)',
           transform: isHovered ? 'scale(1.06)' : 'scale(1)',
           transition: 'transform 0.5s ease',
         }}
       />
 
       <div
         style={{
           position: 'absolute',
           bottom: 0,
           left: 0,
           right: 0,
           height: '60%',
           background: 'linear-gradient(to top, #0e1628 0%, transparent 100%)',
         }}
       />
     </div>
   );
 };
 
 // ════════════════════════════════════════════════════════════════════════════
 // #4: RESPONSIVE IMAGE WITH SRCSET
 // ════════════════════════════════════════════════════════════════════════════
 
 export const ResponsiveImage = ({
   src,
   alt,
   title,
   width = 1200,
   height = 800,
   sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
   className = '',
 }) => {
   const baseUrl = src.split('?')[0];
   const webpUrl = baseUrl.replace(/\.(jpg|jpeg|png)$/i, '.webp');
 
   return (
     <picture>
       <source
         srcSet={`
           ${webpUrl}?w=400&q=80 400w,
           ${webpUrl}?w=800&q=80 800w,
           ${webpUrl}?w=1200&q=80 1200w
         `}
         sizes={sizes}
         type="image/webp"
       />
 
       <source
         srcSet={`
           ${baseUrl}?w=400&q=80 400w,
           ${baseUrl}?w=800&q=80 800w,
           ${baseUrl}?w=1200&q=80 1200w
         `}
         sizes={sizes}
         type="image/jpeg"
       />
 
       <img
         src={`${baseUrl}?w=1200&q=80`}
         alt={alt}
         title={title}
         width={width}
         height={height}
         loading="lazy"
         decoding="async"
         className={className}
       />
     </picture>
   );
 };
 
 // ════════════════════════════════════════════════════════════════════════════
 // #5: AVATAR IMAGE COMPONENT
 // ════════════════════════════════════════════════════════════════════════════
 
 export const OptimizedAvatar = ({
   src,
   alt,
   size = 96,
   priority = false,
 }) => (
   <div
     style={{
       width: size,
       height: size,
       borderRadius: '50%',
       overflow: 'hidden',
       border: '3px solid #00d4b4',
       boxShadow: '0 0 40px rgba(0,212,180,0.3)',
       flexShrink: 0,
     }}
   >
     <OptimizedImage
       src={src}
       alt={alt}
       width={size}
       height={size}
       priority={priority}
       style={{
         width: '100%',
         height: '100%',
         objectFit: 'cover',
       }}
     />
   </div>
 );
 
 // ════════════════════════════════════════════════════════════════════════════
 // #6: LAZY LOAD IMAGE GALLERY
 // ════════════════════════════════════════════════════════════════════════════
 
 export const LazyLoadGallery = ({ images = [] }) => (
   <div
     style={{
       display: 'grid',
       gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
       gap: 16,
     }}
   >
     {images.map((image, index) => (
       <div 
         key={index} 
         style={{ 
           aspectRatio: '1', 
           overflow: 'hidden', 
           borderRadius: 8,
         }}
       >
         <OptimizedImage
           src={image.src}
           alt={image.alt}
           title={image.title}
           width={400}
           height={400}
           priority={index < 3}
           style={{ 
             width: '100%', 
             height: '100%', 
             objectFit: 'cover' 
           }}
         />
       </div>
     ))}
   </div>
 );
 
 // ════════════════════════════════════════════════════════════════════════════
 // CSS ANIMATIONS
 // ════════════════════════════════════════════════════════════════════════════
 
 export const ImageOptimizationStyles = () => (
   <style>{`
     @keyframes pulse {
       0%, 100% { opacity: 1; }
       50% { opacity: 0.5; }
     }
 
     @keyframes shimmer {
       0% { background-position: -1000px 0; }
       100% { background-position: 1000px 0; }
     }
 
     .optimized-img {
       display: block;
       max-width: 100%;
       height: auto;
     }
 
     .optimized-img.loading {
       background: linear-gradient(
         90deg,
         rgba(255,255,255,0.05) 25%,
         rgba(255,255,255,0.1) 50%,
         rgba(255,255,255,0.05) 75%
       );
       background-size: 1000px 100%;
       animation: shimmer 2s infinite;
     }
 
     .optimized-img.loaded {
       animation: fadeIn 0.3s ease-in-out;
     }
 
     @keyframes fadeIn {
       from { opacity: 0; }
       to { opacity: 1; }
     }
 
     img {
       max-width: 100%;
       height: auto;
       display: block;
     }
 
     /* Prevent Cumulative Layout Shift */
     picture {
       display: block;
     }
   `}</style>
    );
   export {
    OptimizedImage,
    HeroImage,
    PortfolioCardImage,
    ResponsiveImage,
    OptimizedAvatar,
    LazyLoadGallery,
    ImageOptimizationStyles
  };