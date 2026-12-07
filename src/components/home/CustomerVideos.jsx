"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function CustomerVideos({ isPremium }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I'm your Leaves Care AI assistant. Ask me anything about our organic products!" }
  ]);
  const [userInput, setUserInput] = useState("");
  const scrollContainerRef = useRef(null);
  const videoRefs = useRef({});
  const sectionRef = useRef(null);
  const [videosVisible, setVideosVisible] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setVideosVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVideosVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!videosVisible) return;
    // Programmatic play trigger once section enters viewport
    Object.values(videoRefs.current).forEach((video) => {
      if (video) {
        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            console.log("Auto-play was prevented by browser restrictions, user interaction required: ", error);
          });
        }
      }
    });
  }, [videosVisible]);

  const VIDEOS = [
    {
      id: 1,
      videoUrl: "/gemini_generated_video_4521c627_gwr_video_mvp.mp4",
      productImage: "/prod_cleanser1.png",
      title: "Facebath Deep Cleansing Facewash All Skin Types...",
      price: "399",
      originalPrice: "529",
      discount: "25% off"
    },
    {
      id: 2,
      videoUrl: "/gemini_generated_video_f43fef9f_gwr_video_mvp.mp4",
      productImage: "/prod_ceramide1.png",
      title: "Sunstalker Korea 3-1 Water Based Moisturiser | Serum | Sunscreen...",
      price: "491",
      originalPrice: "699",
      discount: "30% off"
    },
    {
      id: 3,
      videoUrl: "/original-396ebf73041764c4b0bcb70a4b94a17f.mp4#t=10,20",
      productImage: "/gold_tall.png",
      title: "Mucin SPF 50+++ World's First Snail Mucin Sunscreen Sweat &...",
      price: "599",
      originalPrice: "699",
      discount: "14% off"
    },
    {
      id: 4,
      videoUrl: "/original-396ebf73041764c4b0bcb70a4b94a17f.mp4#t=15,25",
      productImage: "/gold_medium.png",
      title: "Mucin SPF 50++ Absorption Technology Skincare Daily Cream...",
      price: "599",
      originalPrice: "699",
      discount: "14% off"
    },
    {
      id: 5,
      videoUrl: "/original-396ebf73041764c4b0bcb70a4b94a17f.mp4#t=20,30",
      productImage: "/gold_jar.png",
      title: "Mucin Moist Serum - World's 1st Snail Mucin | 9 Hyaluronic Acids...",
      price: "899",
      originalPrice: "999",
      discount: "10% off"
    }
  ];

  const FAQ = [
    { q: "Best for dry skin?", a: "The Bio-Active Ceramide and L'Or Celeste Day Cream provide deep moisture lock." },
    { q: "Is it vegan?", a: "Yes! All Colorier Leaves products are 100% vegan and organic certified." },
    { q: "Active discount code?", a: "Use code LEAVES10 at checkout for an extra 10% off your purchase!" }
  ];

  const handleAskQuestion = (q, a) => {
    setMessages(prev => [
      ...prev,
      { sender: "user", text: q },
      { sender: "bot", text: a }
    ]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsg = userInput.trim();
    setUserInput("");
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);

    setTimeout(() => {
      let botResponse = "Thank you for reaching out! A beauty consultant will connect with you shortly.";
      const query = userMsg.toLowerCase();
      if (query.includes("discount") || query.includes("code") || query.includes("promo")) {
        botResponse = "Use code LEAVES10 to save 10% off your next order!";
      } else if (query.includes("skin") || query.includes("dry")) {
        botResponse = "For dry or sensitive skin, we highly recommend our Bio-Active Ceramide cream and L'Or Celeste line.";
      } else if (query.includes("vegan") || query.includes("organic")) {
        botResponse = "All our products are 100% organic-certified, paraben-free, and vegan!";
      }
      setMessages(prev => [...prev, { sender: "bot", text: botResponse }]);
    }, 800);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className={`py-16 border-t transition-colors duration-500 relative ${
      isPremium ? "bg-zinc-950/20 border-zinc-900" : "bg-[#FDFBF7] border-zinc-100"
    }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4" data-aos="fade-up">
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${
              isPremium ? "text-white" : "text-zinc-900"
            }`}>
              Over <span className={isPremium ? "text-amber-400" : "text-orange-600"}>3.5 Lakh+</span> Happy Customers
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1">
              Watch real experiences with our botanical solutions
            </p>
          </div>

          {/* Slider controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollLeft}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                isPremium 
                  ? "border-zinc-800 hover:bg-zinc-900 text-amber-400" 
                  : "border-zinc-200 hover:bg-zinc-100 text-[#1e5f5a]"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                isPremium 
                  ? "border-zinc-800 hover:bg-zinc-900 text-amber-400" 
                  : "border-zinc-200 hover:bg-zinc-100 text-[#1e5f5a]"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Video Cards Grid/Slider */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-none pb-8 select-none snap-x snap-mandatory"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {VIDEOS.map((item) => (
            <div 
              key={item.id} 
              className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[350px] snap-start flex flex-col group/video"
            >
              {/* Video & overlay wrapper */}
              <div className="relative w-full h-[400px] sm:h-[460px] md:h-[500px]">
                {/* Rounded, overflow-hidden video box */}
                <div className="w-full h-full rounded-2xl overflow-hidden bg-zinc-900 shadow-md relative">
                  {!loadedVideos[item.id] && (
                    <div className="absolute inset-0 bg-zinc-800/80 animate-pulse z-0" />
                  )}
                  <video
                    ref={(el) => (videoRefs.current[item.id] = el)}
                    src={videosVisible ? item.videoUrl : undefined}
                    preload="metadata"
                    loop
                    muted
                    autoPlay={videosVisible}
                    playsInline
                    onLoadedData={() =>
                      setLoadedVideos((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-all duration-700 group-hover/video:scale-105 ${
                      loadedVideos[item.id] ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  
                  {/* Visual Glass gradient shade at the bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Play/Pause indicator overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 bg-black/10 pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-xs flex items-center justify-center text-white">
                      <svg className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Overlapping Product Image - positioned outside the overflow-hidden video box */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-20 h-20 flex items-center justify-center z-20 transition-transform duration-300 hover:scale-110">
                  <div className="relative w-full h-full">
                    <Image
                      src={item.productImage}
                      alt={item.title}
                      fill
                      sizes="100px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Text Card description below */}
              <div className="mt-12 px-1 text-center sm:text-left flex flex-col gap-1.5">
                <h4 className={`text-xs font-semibold leading-relaxed line-clamp-2 h-9 transition-colors duration-300 ${
                  isPremium ? "text-zinc-300 group-hover/video:text-amber-400" : "text-zinc-800 group-hover/video:text-orange-600"
                }`}>
                  {item.title}
                </h4>
                
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-medium">
                  <span className={`font-bold ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
                    ₹{item.price}
                  </span>
                  <span className="text-zinc-400 line-through">
                    ₹{item.originalPrice}
                  </span>
                  <span className={`text-[10px] uppercase font-bold tracking-wider ${
                    isPremium ? "text-amber-400/80" : "text-green-600"
                  }`}>
                    {item.discount}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
