import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Trophy, Pickaxe, TreePine, Heart, Star } from "lucide-react";
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

// --- 3D Daraxt Komponenti ---
const Tree3DViewer = ({ treeType }: { treeType: string }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const light = new THREE.DirectionalLight(0xffffff, 1.2);
    light.position.set(5, 10, 7.5);
    scene.add(light);

    const loader = new GLTFLoader();
    const modelMap: Record<string, string> = {
      apple: '/models/apple_tree/scene.gltf',
      pine: '/models/pine_tree/scene.gltf',
      palm: '/models/palm/scene.gltf',
      golden: '/models/golden_tree/scene.gltf'
    };

    loader.load(modelMap[treeType] || modelMap.apple, (gltf) => {
      const model = gltf.scene;
      
      // --- MODELLARNI RAZMERINI TO'G'IRLASH ---
      // Agar daraxtlar baribir katta bo'lsa, 0.2 sonini yanada kichraytiring
      const scale = treeType === 'palm' ? 0.25 : 0.3; 
      model.scale.set(scale, scale, scale);
      
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      model.position.y = -1.2; // Daraxtni quti ichida pastroqqa tushirish
      
      scene.add(model);
    });

    camera.position.set(0, 2, 7); // Kamerani biroz uzoqlashtirdik
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 3;

    const animate = () => {
      const frameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
      return frameId;
    };
    const frameId = animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (mountRef.current) mountRef.current.innerHTML = "";
      renderer.dispose();
    };
  }, [treeType]);

  return <div ref={mountRef} className="w-full h-full" />;
};

const TreeGamePage = () => {
  const [digCount, setDigCount] = useState(0);
  const [isPlanting, setIsPlanting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [totalTrees, setTotalTrees] = useState(0);
  const [plantedTrees, setPlantedTrees] = useState<Array<{type: string, id: number}>>([]);
  const [currentTreeType, setCurrentTreeType] = useState<string | null>(null);
  const [motivation, setMotivation] = useState("Salom! Men Aqlli Tulkiman. Keling, birgalikda bog' yaratamiz!");

  // --- BOYITILGAN MOTIVATSION GAPLAR ---
  const digMotivations = [
    "Barakalla! Erni yumshatish daraxt ildizi uchun juda muhim! ⛏️",
    "Ajoyib! Sen juda kuchli ekolog ekansan! 💪",
    "Yana ozgina qoldi! Chuqurcha deyarli tayyor! ✨",
    "Tayyor! Endi eng hayajonli lahza - ko'chat ekish! 🌱"
  ];

  const randomFacts = [
    "Bilasizmi? Bitta daraxt yiliga 2 kishi uchun yetarli kislorod beradi! 🌬️",
    "Daraxtlar qushlar va hasharotlar uchun eng shinam uy hisoblanadi! 🐦",
    "Sayyoramizda 3 trilliondan ortiq daraxt bor, keling ularni ko'paytiramiz! 🌍",
    "Daraxt ekish - kelajak avlodga qoldirilgan eng yaxshi sovg'adir! 🎁"
  ];

  const handleDig = () => {
    if (digCount < 4) {
      setDigCount(prev => prev + 1);
      setMotivation(digMotivations[digCount]);
    }
  };

  const handlePlant = () => {
    if (digCount === 4 && !isPlanting) {
      setIsPlanting(true);
      const types = ["apple", "pine", "palm"];
      const newType = Math.random() < 0.1 ? "golden" : types[Math.floor(Math.random() * types.length)];
      
      setCurrentTreeType(newType);
      setPlantedTrees(prev => [...prev, { type: newType, id: Date.now() }]);
      setShowModal(true);
      setMotivation("DAHSHATLI natija! Sen haqiqiy Tabiat Qahramonisan! 🔥");

      setTimeout(() => {
        setShowModal(false);
        setDigCount(0);
        setIsPlanting(false);
        setTotalTrees(prev => prev + 1);
        setCurrentTreeType(null);
        // Har gal ekishdan keyin tasodifiy fakt aytadi
        setMotivation(randomFacts[Math.floor(Math.random() * randomFacts.length)]);
      }, 4500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0FDF4]">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <Link to="/games" className="inline-flex items-center gap-2 mb-6 text-green-700 font-bold hover:translate-x-[-5px] transition-all">
          <ArrowLeft className="w-5 h-5" /> O'yinlar ro'yxatiga qaytish
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tulki va Status Bloki */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border-b-[10px] border-green-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                <Heart className="w-12 h-12 text-red-500" />
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-yellow-300 rounded-3xl flex items-center justify-center text-5xl shadow-lg mb-4 animate-bounce-slow">
                  🦊
                </div>
                <h3 className="font-black text-2xl text-gray-800 mb-2">Aqlli Tulki</h3>
                <div className="bg-blue-50 p-4 rounded-2xl border-2 border-blue-100">
                  <p className="text-blue-800 font-medium italic leading-relaxed">
                    "{motivation}"
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-green-50 p-4 rounded-2xl text-center border-2 border-green-200 shadow-sm">
                  <Star className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                  <p className="text-3xl font-black text-green-700">{totalTrees}</p>
                  <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Daraxtlar</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-2xl text-center border-2 border-orange-200 shadow-sm">
                  <Pickaxe className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-3xl font-black text-orange-700">{digCount}/4</p>
                  <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Bosqich</p>
                </div>
              </div>
            </div>
          </div>

          {/* O'yin Maydoni */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative aspect-video bg-[#FFE896] rounded-[4rem] shadow-2xl border-[14px] border-white overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center">
                {currentTreeType ? (
                  <div className="w-full h-full scale-90">
                    <Tree3DViewer treeType={currentTreeType} />
                  </div>
                ) : (
                  <div className="text-center animate-in fade-in zoom-in duration-500">
                    <div className="text-[11rem] drop-shadow-2xl">
                      {digCount === 4 ? "🕳️" : "🌱"}
                    </div>
                    <div className="mt-4 py-3 px-8 bg-white/90 backdrop-blur-md rounded-full font-black text-gray-800 shadow-xl border-2 border-yellow-200">
                      {digCount === 4 ? "EKISHGA TAYYOR! ✨" : "YERNI QAZISH KERAK ⛏️"}
                    </div>
                  </div>
                )}
              </div>

              {/* Boshqaruv Tugmalari */}
              <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-8 px-10">
                <button 
                  onClick={handleDig} 
                  disabled={digCount >= 4 || isPlanting}
                  className="group relative flex-1 max-w-[220px] py-5 bg-[#D97706] text-white rounded-[2rem] font-black text-lg shadow-[0_8px_0_rgb(146,64,14)] hover:shadow-[0_4px_0_rgb(146,64,14)] hover:translate-y-[4px] active:translate-y-[8px] active:shadow-none transition-all disabled:opacity-40"
                >
                  <span className="flex items-center justify-center gap-3">
                    <Pickaxe className="w-6 h-6 group-hover:rotate-45 transition-transform" /> QAZISH
                  </span>
                </button>
                <button 
                  onClick={handlePlant} 
                  disabled={digCount < 4 || isPlanting}
                  className="group relative flex-1 max-w-[220px] py-5 bg-[#16A34A] text-white rounded-[2rem] font-black text-lg shadow-[0_8px_0_rgb(21,128,61)] hover:shadow-[0_4px_0_rgb(21,128,61)] hover:translate-y-[4px] active:translate-y-[8px] active:shadow-none transition-all disabled:opacity-40"
                >
                  <span className="flex items-center justify-center gap-3">
                    <TreePine className="w-6 h-6 group-hover:scale-125 transition-transform" /> EKISH
                  </span>
                </button>
              </div>
            </div>

            {/* Galereya */}
            <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-8 border-4 border-white shadow-2xl">
              <div className="flex items-center justify-between mb-6 px-2">
                <h3 className="text-2xl font-black text-gray-800 tracking-tight">Mening Bog'im</h3>
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold">
                  {totalTrees} ta daraxt
                </span>
              </div>
              <div className="flex flex-wrap gap-5">
                {plantedTrees.length === 0 && (
                  <div className="w-full py-10 text-center border-4 border-dashed border-gray-100 rounded-[2rem]">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Hali daraxtlar yo'q</p>
                  </div>
                )}
                {plantedTrees.map(tree => (
                  <div key={tree.id} className="w-24 h-24 bg-gradient-to-tr from-white to-green-50 rounded-[2rem] shadow-lg border-2 border-green-100 flex items-center justify-center text-5xl hover:rotate-6 hover:scale-110 transition-all cursor-pointer">
                    {tree.type === 'apple' ? '🍎' : tree.type === 'pine' ? '🌲' : tree.type === 'palm' ? '🌴' : '🌟'}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabrik Modali */}
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4">
            <div className="bg-white rounded-[4rem] p-12 text-center shadow-[0_0_50px_rgba(34,197,94,0.3)] max-w-sm border-[6px] border-green-400 animate-in zoom-in duration-300">
               <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Trophy className="w-14 h-14 text-yellow-500 animate-bounce" />
               </div>
               <h2 className="text-5xl font-black text-gray-800 mb-4">DAHSHAT!</h2>
               <p className="text-xl font-bold text-gray-600 mb-8">Sen haqiqiy Tabiat Qahramonisan!</p>
               <div className="py-4 px-10 bg-green-600 text-white rounded-3xl inline-flex items-center gap-3 font-black text-2xl shadow-lg">
                 <Sparkles className="w-8 h-8" /> +50 XP
               </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TreeGamePage;