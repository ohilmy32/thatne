import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Search, ShoppingBag, Menu, X, Award, Book, Camera, Heart, ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';

const FadeInSection = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const current = domRef.current;
    if (current) observer.observe(current);
    return () => current && observer.unobserve(current);
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {children}
    </div>
  );
};

const PeterSandersWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(() => Math.floor(Math.random() * 34));
  const [scrolled, setScrolled] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartQuantity, setCartQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [currentExhibitionSlide, setCurrentExhibitionSlide] = useState(0);

  const exhibitionImages = [
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421893/DSC_3395_joym2e.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421849/Screenshot_2026-01-14_at_12.17.21_PM_oqg7gn.png",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421811/Screenshot_2026-01-14_at_12.16.36_PM_schzci.png",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421696/DSC_2724_tfsfub.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/ICON_n0mlna.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/DSC_3497_igdfui.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/DSC_3423_copy_c4qzju.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/itsott_05_fopiak.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421688/DSC_8212Faisal-1_copy_dna98f.jpg"
  ];

  const slides = [
    { id: 1, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider49_eqpird.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 2, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider51_pgduyy.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 3, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider50_lldwpx.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 4, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider46_ncqo90.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 5, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider48_dcsebk.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 6, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider47_tpeacz.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 7, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider43_zsl2cu.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 8, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider42_x3dfes.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 9, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419958/peter-sanders-slider40_cwwa2f.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 10, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider39_nlecpo.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 11, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider37_tiytia.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 12, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider38_vuyddq.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 13, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider35_kvyeot.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 14, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider31_rmnulv.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 15, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider36_ayhzni.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 16, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider19_o3e3ed.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 17, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419956/peter-sanders-slider30_jncbhw.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 18, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider29_fev5j4.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 19, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider26_fprudb.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 20, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider24_rqtfvx.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 21, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider21_dy0zbi.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 22, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider14_lxprys.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 23, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider7_sqevdq.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 24, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider23_zwoy3j.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 25, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider11_m5pxgi.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 26, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider3_ggugvi.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 27, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider17_p0xfif.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 28, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/1peter-sanders-slider44_dlqcxo.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 29, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider10_wmgzwh.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 30, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider12_q09irt.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 31, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider16_aa6cmd.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 32, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider5_jifkov.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 33, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider18_sjpjq1.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 34, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768442807/icons-2_sgt04h.jpg", color: "from-gray-700 via-gray-600 to-gray-800" }
  ];

  const collections = [
    {
      id: 'sixties',
      name: "60's and Musicians",
      description: "Iconic photographs from London's 1960s music scene, featuring legendary artists at the peak of their careers.",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768366869/1_rsanoy.png"
    },
    {
      id: 'subcontinent',
      name: "Asian Subcontinent",
      description: "India, Pakistan and Bangladesh - documenting diverse Muslim communities and rich cultural traditions.",
      color: "from-rose-700 to-pink-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/Asian_Sub_k6vbe1.webp"
    },
    {
      id: 'maghreb',
      name: "The Maghreb",
      description: "North African life and landscapes from Morocco to Tunisia, capturing markets, medinas and daily life.",
      color: "from-orange-700 to-red-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/The_Maghreb_zlwoel.webp"
    },
    {
      id: 'eastafrica',
      name: "East Africa",
      description: "Documenting Islamic culture and traditions across East African communities.",
      color: "from-amber-800 to-yellow-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/East_Africa_xma7ds.webp"
    },
    {
      id: 'fareast',
      name: "Far East",
      description: "Muslim communities of Southeast Asia and the Pacific, capturing diverse cultural expressions of faith.",
      color: "from-teal-700 to-cyan-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/Far_East_avuabd.webp"
    },
    {
      id: 'silk',
      name: "The Silk Route",
      description: "Following ancient trade routes through Central Asia and China, documenting Muslim communities along the way.",
      color: "from-cyan-800 to-blue-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/the_silk_route_gn1czh.webp"
    },
    {
      id: 'europe',
      name: "Muslim Europe",
      description: "Islamic heritage and contemporary Muslim life across European nations.",
      color: "from-slate-700 to-gray-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/muslim_europe_la1pcn.webp"
    },
    {
      id: 'sacred',
      name: "Sacred Earth",
      description: "Journey through the holiest sites of Islam, from the Grand Mosque in Mecca to ancient pilgrimage routes across the Muslim world.",
      color: "from-emerald-800 to-green-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370041/sacred_earth_rjz4ep.webp"
    },
    {
      id: 'middle',
      name: "The Middle East",
      description: "From the Arabian Peninsula to the Levant, capturing the heart of the Islamic world.",
      color: "from-yellow-700 to-amber-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/the_middle_east_liegnk.webp"
    },
    {
      id: 'architecture',
      name: "Architecture",
      description: "Stunning Islamic architecture from mosques and madrasas to palaces and mausoleums.",
      color: "from-blue-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768437216/morocco_02_vxomub.jpg"
    },
    {
      id: 'portraits',
      name: "Portraits",
      description: "Intimate portraits capturing the dignity, wisdom and humanity of people across the Islamic world.",
      color: "from-amber-700 to-orange-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/portraits_dfttfu.webp"
    },
    {
      id: 'imilchil',
      name: "Imilchil Wedding Festival",
      description: "Documenting the famous Berber wedding festival in the Atlas Mountains of Morocco.",
      color: "from-fuchsia-700 to-purple-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/imilchil_wedding_festival_uo7zoj.webp"
    },
  ];

  const generateGalleryImages = (collectionId) => {
    // Real images for 60s and Musicians collection
    if (collectionId === 'sixties') {
      const musiciansImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440158/musicians_13_aivprs.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440156/musicians_12_lttj14.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440154/musicians_11_m2o05t.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440154/musicians_11_m2o05t.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440123/musicians_07_mrydjm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440121/musicians_08_bpggwp.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440119/musicians_05_bqjums.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440117/musicians_09_fxtu8k.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440114/musicians_06_lpq5lg.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440112/musicians_02_jjpxow.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440110/musicians_04_vukksc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440108/musicians_03_bh1jtk.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440106/musicians_01_pwexov.jpg"
      ];

      return musiciansImages.map((url, i) => ({
        id: i,
        title: `60's and Musicians ${i + 1}`,
        location: "London",
        year: "1960s",
        imageUrl: url
      }));
    }

    if (collectionId === 'eastafrica') {
      const eastAfricaImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446820/zanzibar_03_lmnfqi.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446819/zanzibar_02_tx5bnd.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446819/zanzibar_01_cnvz1q.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446818/kenya_11_jsjev9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446817/kenya_12_ahjgg3.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446816/kenya_14_mmn2rh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446815/kenya_10_vhmqkc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446814/kenya_13_egmzgv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446813/kenya_04_bn0hbt.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446812/kenya_07_tmfdk1.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446811/kenya_09_kwqpzw.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_05_potxwm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_03_bqoefs.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_02_cnbux3.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_08_eyoict.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_01_jg8xej.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_06_buapqv.jpg"
      ];

      return eastAfricaImages.map((url, i) => ({
        id: i,
        title: `East Africa ${i + 1}`,
        location: "East Africa",
        year: "various",
        imageUrl: url
      }));
    }

    if (collectionId === 'subcontinent') {
      const subcontinentImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446988/The-Art-of-Seeing-Searching-for-Light_rt90xz.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446987/india_22_rhay6v.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446986/india_21_nlqyrl.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446986/india_21_nlqyrl.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446985/india_20_r4yogh.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446984/india_18_ieuvxp.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446983/ind_de_sad_030_wsnxl5.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446982/ind_ab_pat_001-RGB-Dark-510x741_bxndwv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446980/ind_wh_peo_006_rfxdqb.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446979/ind_de_ras_014_biyrdy.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446978/DSC_1098-1-copy-copy-688x1030-1-510x764_dhreq9.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446977/DSC_0887-1-copy-copy-688x1030-1-510x764_e4rnuv.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446976/16a-Elderly-lady-in-Andhra-Pradesh-Puttaparthi-S.India-1-copy_ntfbbd.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446975/7a-Gypsy-Andhra-Pradesh-Puttaparthi-S.India-1-copy_ogsnyy.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446974/15a-Andhra-Pradesh-Puttaparthi-S.India-1-copy_vpxbnd.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446973/3d-Sikh-Colony-Beas-N.India-1_ua5fn2.webp"
      ];

      return subcontinentImages.map((url, i) => ({
        id: i,
        title: `Asian Subcontinent ${i + 1}`,
        location: "Asian Subcontinent",
        year: "various",
        imageUrl: url
      }));
    }

    // Real images for Sacred Earth collection
    if (collectionId === 'maghreb') {
      const maghrebImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422130/morocco_31_ywo5ko.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422127/morocco_32_urzpoh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422127/morocco_30_kjl2w9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422126/morocco_29_tbxwx6.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422125/morocco_28_zfivzw.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422124/morocco_27_wai8pa.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422124/morocco_26_gohkqc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422123/morocco_25_ue5xgg.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422123/morocco_24_xusabo.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422122/morocco_23_ybhf9h.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422121/morocco_22_lavioh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422121/morocco_21_rxofkv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422120/morocco_20_jmcozq.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422119/morocco_19_ajw78z.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422119/morocco_18_icjsvj.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422118/morocco_17_xz6bab.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422118/morocco_16_jlnum4.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422117/morocco_15_x17e9b.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422117/morocco_14_gtw87i.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422116/morocco_13_g7romm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422115/morocco_12_xj8qj4.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422115/morocco_11_jhtc8k.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422114/morocco_10_l9sr3z.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422114/morocco_09_t0qj5v.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422113/morocco_04_tpvb4p.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422112/morocco_08_cbphpm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422112/morocco_03_lpmza9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_07_fr8eon.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_01_p2e16b.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_02_jisbhz.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422110/morocco_05_mrgway.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422109/morocco_06_bncxb3.jpg"
      ];

      return maghrebImages.map((url, i) => ({
        id: i,
        title: `Maghreb ${i + 1}`,
        location: "The Maghreb",
        year: "various",
        imageUrl: url
      }));
    }

    if (collectionId === 'sacred') {
      const sacredEarthImages = [
        'https://cdn.hasselblad.com/0ee5b756-d9b1-4365-865e-a22b652a196c_snaking.jpg',
        'https://cdn.hasselblad.com/hasselblad-com/b9bec502-e0f8-4f42-b2e1-fda830c67c13_8b568004bdba3dba6910592e45bd9b3ef57d0dd3_cover---courtous.jpg',
        'https://cdn.hasselblad.com/c7dcc48b-0eee-4b5b-aa0a-86040c28f260_hokkaido+39.jpg',
        'https://cdn.hasselblad.com/hasselblad-com/39f45d99-07eb-4ddc-9641-2aa3e5ba4c61_Pa%C3%ADs+Tropical_x2000.jpg'
      ];

      // Create 16 images (4x4 grid) by repeating the 4 images
      return Array.from({ length: 16 }, (_, i) => ({
        id: i,
        title: `Sacred Earth ${i + 1}`,
        location: "Sacred Site",
        year: "2024",
        imageUrl: sacredEarthImages[i % 4]
      }));
    }

    // Placeholder colors for other collections
    const colors = {
      portraits: ['from-amber-600 to-orange-700', 'from-orange-600 to-red-600', 'from-yellow-600 to-amber-700'],
      architecture: ['from-blue-600 to-indigo-700', 'from-indigo-600 to-purple-700', 'from-cyan-600 to-blue-700'],
      maghreb: ['from-orange-600 to-red-700', 'from-red-600 to-pink-700', 'from-amber-600 to-orange-700'],
      subcontinent: ['from-purple-600 to-pink-700', 'from-pink-600 to-rose-700', 'from-fuchsia-600 to-purple-700'],
      rock: ['from-red-600 to-pink-700', 'from-pink-600 to-fuchsia-700', 'from-rose-600 to-red-700'],
      silk: ['from-cyan-600 to-blue-700', 'from-blue-600 to-indigo-700', 'from-sky-600 to-cyan-700'],
      middle: ['from-yellow-600 to-amber-700', 'from-amber-600 to-orange-700', 'from-orange-600 to-yellow-600']
    };

    const collectionColors = colors[collectionId] || ['from-emerald-600 to-teal-700', 'from-green-700 to-emerald-800', 'from-teal-600 to-cyan-700'];

    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      title: `Image ${i + 1}`,
      location: "Location Name",
      year: "2010",
      color: collectionColors[i % collectionColors.length]
    }));
  };

  const products = [
    {
      id: 1,
      title: "HEAVEN, EARTH and THE TEN THOUSAND THINGS",
      subtitle: "The Lives of the Muslims in China",
      price: 85,
      description: "Over a period of twelve years, internationally acclaimed photographer Peter Sanders travelled throughout China to capture images of Chinese Muslims and their unique spiritual culture. The project has taken 25 years to bring to fruition.",
      specs: ["Hardcover", "Over 300 pages", "Full color photographs", "Published 2024"],
      type: "Book",
      color: "from-amber-900 to-orange-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427938/heaven_s5bet4.jpg",
      galleryImages: [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522983/Screenshot_2026-01-15_at_4.20.40_PM_cclf2e.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522984/Screenshot_2026-01-15_at_4.20.48_PM_zlsyah.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522984/Screenshot_2026-01-15_at_4.21.00_PM_gf2xuu.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522986/Screenshot_2026-01-15_at_4.21.11_PM_gatoo4.png"
      ]
    },
    {
      id: 2,
      title: "Meetings with Mountains",
      subtitle: "Encounters with Saints and Sages of the Islamic World",
      price: 65,
      description: "For nearly one half a century acclaimed British photographer Peter Sanders has traveled the earth to capture images of the saints of Islam. A fifty-year project with a foreword by His Holiness the Dalai Lama.",
      specs: ["Book Pages: 385", "Size: 30.5cm x 30.5cm", "Weight: 3 Kilo", "Published 2023"],
      type: "Book",
      color: "from-teal-900 to-cyan-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427943/mountains_bwrakm.png"
    },
    {
      id: 3,
      title: "Art of Integration",
      subtitle: "Muslims in British Life",
      price: 30,
      description: "A graceful and visually poetic reminder that Muslims have been part of British life for well over a century and have made an important contribution to the United Kingdom's rich cultural diversity.",
      specs: ["Full color photography", "Cultural documentation", "Contemporary Britain", "Published 2022"],
      type: "Book",
      color: "from-blue-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427937/art_of_integration_kxolae.jpg"
    },
    {
      id: 4,
      title: "In the Shade of the Tree",
      subtitle: "Islamic Heritage Photography",
      price: 30,
      description: "A visual journey through Islamic heritage and sacred spaces, capturing the spiritual essence of Muslim communities around the world.",
      specs: ["Hardcover", "Full color photographs", "Cultural heritage", "Published 2021"],
      type: "Book",
      color: "from-emerald-900 to-teal-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768429009/Screenshot_2026-01-14_at_2.16.38_PM_elbmlz.png"
    },
    {
      id: 5,
      title: "An Odyssey of Peace, Searching for Light",
      subtitle: "Spiritual Photography",
      price: 50,
      description: "A photographic exploration of spiritual traditions and peaceful coexistence across cultures and faiths.",
      specs: ["Hardcover", "Premium quality paper", "Full color throughout", "Published 2020"],
      type: "Book",
      color: "from-purple-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768428191/Screenshot_2026-01-14_at_2.03.04_PM_nhj5ch.png"
    },
    {
      id: 6,
      title: "EXEMPLARS FOR OUR TIME",
      subtitle: "Full Set - 9 Books",
      price: 195,
      description: "Complete collection of nine books focusing on individual saintly exemplars, exploring their lives as sources of guidance and inspiration.",
      specs: ["9 book set", "Hardcover editions", "Comprehensive collection", "Full color photography"],
      type: "Book",
      color: "from-slate-700 to-gray-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427942/exemplars_l1bgdv.jpg"
    },

  ];

  const timeline = [
    {
      decade: "1960s",
      title: "Rock and Roll London",
      description: "Began career as one of London's leading music photographers, capturing iconic images of Jimi Hendrix, Bob Dylan, The Rolling Stones.",
      achievements: ["Photographed major rock concerts", "Images became classics", "Worked with top publications"]
    },
    {
      decade: "1970s",
      title: "Spiritual Journey Begins",
      description: "Traveled through India and Morocco. In 1971, obtained rare permission to photograph the Hajj.",
      achievements: ["First major documentation of Hajj", "Converted to Islam", "Began Islamic photography"]
    },
    {
      decade: "1980s-1990s",
      title: "Documenting the Islamic World",
      description: "Dedicated decades to photographing Muslim communities across continents.",
      achievements: ["Published first major books", "Exhibitions worldwide", "Established reputation"]
    },
    {
      decade: "2000s-Present",
      title: "Legacy and Education",
      description: "Continued documentation while focusing on major book projects and teaching workshops.",
      achievements: ["Meetings with Mountains project", "Art of Seeing workshops", "MOSAIC Ambassador"]
    }
  ];

  useEffect(() => {
    if (currentPage === 'home') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [currentPage, slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentPage === 'exhibitions') {
      const timer = setInterval(() => {
        setCurrentExhibitionSlide((prev) => (prev + 1) % exhibitionImages.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [currentPage, exhibitionImages.length]);

  // Keyboard navigation for Exhibitions carousel
  useEffect(() => {
    if (currentPage !== 'exhibitions') return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentExhibitionSlide((prev) => (prev - 1 + exhibitionImages.length) % exhibitionImages.length);
      } else if (e.key === 'ArrowRight') {
        setCurrentExhibitionSlide((prev) => (prev + 1) % exhibitionImages.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, exhibitionImages.length]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Lightbox Navigation
      if (lightboxOpen && lightboxImage?.images) {
        if (e.key === 'ArrowLeft') {
          setLightboxImage(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
          }));
        } else if (e.key === 'ArrowRight') {
          setLightboxImage(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex + 1) % prev.images.length
          }));
        } else if (e.key === 'Escape') {
          closeLightbox();
        }
      }
      // 2. Homepage Carousel Navigation
      else if (currentPage === 'home') {
        if (e.key === 'ArrowLeft') {
          setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
        } else if (e.key === 'ArrowRight') {
          setCurrentSlide(prev => (prev + 1) % slides.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxImage, currentPage, slides.length]);

  const openLightbox = (image) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage(null);
  };

  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'collection') setSelectedCollection(data);
    if (page === 'product') {
      setSelectedProduct(data);
      setSelectedSize(data.sizes ? data.sizes[0].name : 'medium');
      setCartQuantity(1);
    }
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  };

  const getCurrentPrice = () => {
    if (selectedProduct?.sizes) {
      const size = selectedProduct.sizes.find(s => s.name === selectedSize);
      return size?.price || selectedProduct.price;
    }
    return selectedProduct?.price || 0;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="w-full px-6 py-4 md:px-12">
          <div className="flex items-center justify-between">
            <div
              onClick={() => navigateTo('home')}
              className="text-xl tracking-wider font-light cursor-pointer text-gray-900 transition-colors duration-300"
            >
              PETER SANDERS
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Portfolio', page: 'work' },
                { label: 'About', page: 'about' },
                { label: 'Shop', page: 'shop' },
                { label: 'Foundation', page: 'foundation' },
                { label: 'Exhibitions', page: 'exhibitions' },
                { label: 'Interviews', page: 'interviews' },
                { label: 'Contact', page: 'contact' }
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className="text-sm tracking-wide text-gray-900 hover:opacity-70 transition-opacity"
                >
                  {item.label}
                </button>
              ))}
              <ShoppingBag className="w-5 h-5 cursor-pointer text-gray-900 hover:opacity-70 transition-opacity" />
            </div>
          </div>
        </div>

      </nav>

      {currentPage === 'home' && (
        <div>
          <section className="relative h-screen overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                {/* Real image with fallback */}
                {slide.imageUrl ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', slide.imageUrl);
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'block';
                    }}
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`} />
                )}
              </div>
            ))}


          </section>

          <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Photography shaped by meaning, faith, and tradition
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-gray-600">
                From the cultural upheaval of the 1960s to the sacred landscapes of the Muslim world, Peter Sanders' photography reflects an enduring pursuit of meaning. What began with documenting artists seeking truth evolved into a decades-long engagement with faith, tradition, and everyday spiritual life, capturing communities shaped by dignity, compassion, and continuity.
              </p>
            </div>
          </section>

          <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h2 className="text-3xl md:text-4xl font-light mb-2">Collections</h2>
                  <p className="text-gray-600 font-light">Explore photographic series by region and theme</p>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="hidden md:block text-sm hover:opacity-70 transition-opacity border-b border-gray-900 pb-1"
                >
                  View All →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
                {collections.slice(0, 4).map((collection, index) => {
                  const homepageImages = [
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366869/1_rsanoy.png', // 60's and Musicians
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/2_sbuuu6.png', // Asian Subcontinent
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/morocco_11_eejpik.jpg', // Maghreb
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/sudan_12_ashhfj.jpg' // East Africa
                  ];

                  return (
                    <div
                      key={collection.id}
                      className="group cursor-pointer"
                      onClick={() => navigateTo('collection', collection)}
                    >
                      <div className="aspect-square mb-4 overflow-hidden rounded border border-gray-200 bg-gray-100">
                        <img
                          src={homepageImages[index]}
                          alt={collection.name}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            console.error('Collection image failed to load:', homepageImages[index]);
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-300 text-sm font-light">Collection Image</div>';
                          }}
                        />
                      </div>
                      <h3 className="text-lg font-light mb-1 group-hover:opacity-70 transition-opacity">
                        {collection.name}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div >
      )}

      {
        currentPage === 'work' && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <h1 className="text-4xl font-light mb-16">Collections</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {collections.map((collection) => (
                  <div
                    key={collection.id}
                    className="cursor-pointer group"
                    onClick={() => navigateTo('collection', collection)}
                  >
                    <div className="aspect-square mb-4 overflow-hidden rounded border border-gray-200 bg-gray-100">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          console.error('Collection image failed to load:', collection.image);
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-300 text-sm font-light">Collection Image</div>';
                        }}
                      />
                    </div>
                    <h3 className="text-xl font-light group-hover:opacity-70 transition-opacity">{collection.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'collection' && selectedCollection && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <button onClick={() => navigateTo('work')} className="mb-8 flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </button>
              <h1 className="text-4xl font-light mb-16">{selectedCollection.name}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
                {generateGalleryImages(selectedCollection.id).slice(0, 12).map((img, index) => (
                  <div key={img.id} onClick={() => openLightbox(img)} className="cursor-pointer group overflow-hidden w-full" style={{ aspectRatio: '1 / 1' }}>
                    {img.imageUrl ? (
                      // Real image for Sacred Earth
                      <div className="w-full h-full relative overflow-hidden bg-gray-200">
                        <img
                          src={img.imageUrl}
                          alt={img.title}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-400 text-xs">Image unavailable</div>';
                          }}
                        />
                      </div>
                    ) : (
                      // Placeholder with split design for other collections
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 transition-all duration-300 relative">
                        <div className={`absolute inset-0 bg-gradient-to-r ${index % 2 === 0 ? 'from-gray-400 to-transparent' : 'from-transparent to-gray-400'}`}
                          style={{ clipPath: index % 2 === 0 ? 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' : 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'about' && (
          <div className="bg-white min-h-screen">
            {/* Hero Image */}
            {/* Hero Image */}
            <div className="w-full h-[47vh] min-h-[335px] max-h-[470px] relative overflow-hidden bg-gradient-to-br from-[#2a2a2a] via-[#4a4a4a] to-[#3a3a3a] flex items-center justify-center">
              <img src="https://res.cloudinary.com/df1qocyat/image/upload/v1768674817/e8f55b30-05ef-491a-8dcc-c8448b939519_wrzo4g.jpg" className="w-full h-full object-cover" alt="Hero" />
            </div>

            <main className="max-w-[820px] mx-auto py-20 px-8">
              {/* Opening Quote */}
              <FadeInSection>
                <blockquote className="font-serif text-2xl md:text-3xl italic font-normal text-gray-900 text-center mb-16 leading-relaxed">
                  "Photography begins with presence. When I lift the camera, I am reminded that I am not the one who gives form to the world before me. I am simply attentive to it. What we photograph has already been shaped. To take a photograph is not to claim creation, but to bear witness with humility, gratitude, and care, capturing a moment as it has been entrusted to us."
                </blockquote>
              </FadeInSection>

              <FadeInSection>
                <section className="mb-10 text-lg md:text-[18px] leading-[1.8] font-spectral text-gray-900 space-y-6">
                  <p>Peter Sanders is one of the most distinguished photographers of the Islamic world. Over five decades, he has created an unparalleled visual record of Muslim life, culture, and spirituality across the globe—from the sacred cities of Mecca and Medina to the remote villages of West Africa, from the grand mosques of Istanbul to the Sufi gatherings of Pakistan.</p>
                  <p>Born in London in 1946, Sanders came of age during the vibrant 1960s counterculture. As a young photographer, he captured iconic images of rock legends including Jimi Hendrix, Bob Dylan, The Rolling Stones, and The Who. His photographs from this era remain definitive documents of a transformative period in music history, appearing in countless books, documentaries, and exhibitions worldwide.</p>
                </section>
              </FadeInSection>

              <FadeInSection>
                <div className="grid md:grid-cols-3 gap-6 my-14">
                  {[
                    { loc: "Mecca,", year: "1971", desc: "Pilgrims circling the Kaaba during Hajj", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674817/makkah_08_gcjuot.jpg" },
                    { loc: "Morocco,", year: "1975", desc: "A scholar in the ancient medina of Fez", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674817/mwm_03_ecxwrb.jpg" },
                    { loc: "London,", year: "1967", desc: "Jimi Hendrix backstage at the Saville Theatre", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674818/image-6_pf0p7v.jpg" }
                  ].map((item, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="w-full h-[220px] bg-gray-200 overflow-hidden">
                        <img src={item.img} alt={item.desc} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="mt-3">
                        <span className="font-serif font-semibold text-sm text-gray-900">{item.loc}</span>
                        <span className="ml-1 italic text-gray-500 text-sm">{item.year}</span>
                        <p className="text-[0.85rem] text-gray-600 mt-1 leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeInSection>

              <FadeInSection>
                <section className="mb-10 text-lg md:text-[18px] leading-[1.8] font-spectral text-gray-900">
                  <p>In 1971, Sanders embraced Islam—a spiritual turning point that would redirect his artistic vision entirely. Where once he had documented the ephemeral world of rock and roll, he now devoted himself to capturing the timeless traditions and sacred spaces of the Muslim world. With unprecedented access granted by his faith, he became one of the only Western photographers permitted to document the Hajj pilgrimage and the holy cities.</p>
                </section>
              </FadeInSection>

              <FadeInSection>
                {/* Pull Quote */}
                <blockquote className="font-serif text-[1.35rem] italic text-gray-700 py-8 my-10 pl-8 border-l-2 border-gray-900 leading-relaxed">
                  "I was searching for something beyond the material world. When I found Islam, I found a purpose for my photography—to show the beauty and dignity of a civilization that the West rarely sees."
                </blockquote>
              </FadeInSection>

              <FadeInSection>
                <section className="mb-10 text-lg md:text-[18px] leading-[1.8] font-spectral text-gray-900 space-y-6">
                  <p>For the next five decades, Sanders travelled extensively throughout the Islamic world. He documented the living traditions of Sufism in Turkey, Syria, and North Africa. He photographed the last generation of traditional craftsmen in the souks of Damascus and Aleppo. He captured portraits of scholars, saints, and ordinary believers with equal reverence, creating intimate windows into worlds that remain largely invisible to Western audiences.</p>
                  <p>His work is distinguished by its profound respect for its subjects and its mastery of natural light. Sanders approaches each photograph as an act of devotion, waiting patiently for the moment when inner spiritual beauty becomes visible on the surface. His portraits, in particular, reveal a quality of stillness and presence that transcends mere documentation.</p>
                </section>
              </FadeInSection>

              <FadeInSection>
                <div className="grid md:grid-cols-3 gap-6 my-14">
                  {[
                    { loc: "Istanbul,", year: "1983", desc: "Whirling dervishes at the Galata Mevlevihanesi", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674817/turkey_08_ratv4k.jpg" },
                    { loc: "Mali,", year: "1990", desc: "The Great Mosque of Djenné at dawn", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674817/mali_10_ofiw5p.jpg" },
                    { loc: "Syria,", year: "2001", desc: "Sunset prayers at the Umayyad Mosque, Damascus", img: "https://res.cloudinary.com/df1qocyat/image/upload/v1768674818/Syria-Dam-DSC_0050-1_sxym5k.jpg" }
                  ].map((item, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="w-full h-[220px] bg-gray-200 overflow-hidden">
                        <img src={item.img} alt={item.desc} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="mt-3">
                        <span className="font-serif font-semibold text-sm text-gray-900">{item.loc}</span>
                        <span className="ml-1 italic text-gray-500 text-sm">{item.year}</span>
                        <p className="text-[0.85rem] text-gray-600 mt-1 leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeInSection>

              <FadeInSection>
                <blockquote className="font-serif text-[1.35rem] italic text-gray-700 py-8 my-10 pl-8 border-l-2 border-gray-900 leading-relaxed">
                  "The camera has allowed me to be present at moments of extraordinary grace. My role is simply to be attentive—to wait, to watch, and to recognize when the sacred becomes visible."
                </blockquote>
              </FadeInSection>

              <FadeInSection>
                <section className="mb-10 text-lg md:text-[18px] leading-[1.8] font-spectral text-gray-900 space-y-6">
                  <p>Sanders has published numerous acclaimed books, including <em>In the Shade of the Tree</em>, <em>The Art of Integration</em>, and <em>Meetings with Mountains</em>. His photographs have been exhibited at major institutions including the British Museum, the Victoria and Albert Museum, and the Institut du Monde Arabe in Paris. His work forms part of permanent collections in museums across Europe and the Middle East.</p>
                  <p>Beyond documentation, Sanders sees his work as bridge-building—using the universal language of imagery to foster understanding between cultures. At a time when Islam is so often reduced to headlines and stereotypes, his photographs offer a counter-narrative of beauty, contemplation, and shared humanity.</p>
                </section>
              </FadeInSection>

              <FadeInSection>
                <div className="my-14">
                  <div className="w-full h-[400px] bg-gray-200 overflow-hidden">
                    <img src="https://res.cloudinary.com/df1qocyat/image/upload/v1768675073/madinah_08_wfbbpa.jpg" alt="Medina" className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="font-serif font-semibold text-sm text-gray-900">Medina,</span>
                    <span className="ml-1 italic text-gray-500 text-sm">2015</span>
                    <p className="text-[0.85rem] text-gray-600 mt-1 leading-snug">The Prophet's Mosque at night during Ramadan</p>
                  </div>
                </div>
              </FadeInSection>


              <FadeInSection>
                <section className="mb-10 text-lg md:text-[18px] leading-[1.8] font-spectral text-gray-900">
                  <p>Now in his eighth decade, Sanders continues to photograph and teach. He conducts workshops on contemplative photography and speaks widely about the intersection of art and spirituality. His archive, spanning over fifty years, represents one of the most comprehensive visual records of the Islamic world in existence—a testament to a life devoted to seeing, and helping others see, the sacred in the everyday.</p>
                </section>
              </FadeInSection>

              <FadeInSection>
                <blockquote className="font-serif text-[1.35rem] italic text-gray-700 py-8 my-10 pl-8 border-l-2 border-gray-900 leading-relaxed">
                  "Every photograph is a kind of prayer. You offer your attention, your presence, your patience. And sometimes, if you're fortunate, something is given back."
                </blockquote>
              </FadeInSection>

            </main>
          </div>
        )
      }


      {
        currentPage === 'shop' && (
          <div className="pt-24 pb-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16 text-center">
                <h1 className="text-5xl md:text-6xl font-light mb-6">Shop</h1>

              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer"
                    onClick={() => navigateTo('product', product)}
                  >
                    <div className="relative mb-4 overflow-hidden bg-gray-100">
                      {/* Product placeholder */}
                      {product.image ? (
                        <div className="aspect-square w-full relative">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${product.color} flex items-center justify-center text-white/20 text-sm font-light">Book Cover</div>`;
                            }}
                          />
                        </div>
                      ) : (
                        <div className={`aspect-square w-full bg-gradient-to-br ${product.color} transition-opacity duration-500 group-hover:opacity-90 flex items-center justify-center`}>
                          <div className="text-white/20 text-sm font-light">Book Cover</div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-light leading-tight group-hover:text-gray-600 transition-colors h-10 line-clamp-2">
                        {product.title}
                      </h3>

                      <p className="text-sm text-gray-500 font-light h-5 line-clamp-1">
                        {product.subtitle}
                      </p>

                      <p className="text-lg text-gray-900 font-light">
                        £{product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'product' && selectedProduct && (
          <div className="pt-24 pb-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <button
                onClick={() => navigateTo('shop')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span className="font-light">Back to Shop</span>
              </button>

              <div className="grid md:grid-cols-2 gap-16">
                {/* New Book Page Logic */}
                {selectedProduct.title.includes("HEAVEN, EARTH") ? (
                  <div className="col-span-2">
                    {/* Header / Title Area */}
                    <header className="max-w-[720px] mx-auto mb-24 text-center">
                      <h1 className="font-serif text-[clamp(2.5rem,6vw,3.5rem)] font-light leading-[1.2] mb-4 uppercase tracking-wide">
                        {selectedProduct.title}
                      </h1>
                      <p className="font-serif text-[clamp(1.25rem,3vw,1.5rem)] italic text-gray-600 mb-16">
                        {selectedProduct.subtitle}
                      </p>
                      <p className="text-lg leading-[1.8] text-gray-600 max-w-[648px] mx-auto font-spectral">
                        Heaven, Earth and Ten Thousand Things brings together a sustained body of work by Peter Sanders, developed over more than two decades and focused on China. It represents not merely a collection of photographs, but a considered statement shaped by long-term engagement, careful observation, and deep respect for place.
                      </p>
                    </header>

                    {/* Hero Image */}
                    <div className="mb-16">
                      <div className="w-full aspect-[3/2] bg-gray-200 flex items-center justify-center overflow-hidden">
                        <img src="https://res.cloudinary.com/df1qocyat/image/upload/v1768427938/heaven_s5bet4.jpg" className="w-full h-full object-cover" alt="Book Hero" />
                      </div>
                    </div>

                    {/* Introductory Text */}
                    <div className="max-w-[720px] mx-auto mb-24">
                      <p className="text-lg leading-[1.8] mb-6 font-spectral text-gray-800">
                        Over a period of twelve years, Peter Sanders travelled extensively throughout China, documenting Muslim communities and their spiritual and cultural life. Although the photographs were made over more than a decade, the project itself has taken twenty-five years to reach completion, reflecting a process defined by patience, trust, and continuity.
                      </p>
                    </div>

                    {/* Full Width Image */}
                    <div className="mb-24">
                      <div className="w-full aspect-[16/9] bg-gray-200 flex items-center justify-center overflow-hidden">
                        {selectedProduct.galleryImages && selectedProduct.galleryImages[0] ? (
                          <img src={selectedProduct.galleryImages[0]} className="w-full h-full object-cover" alt="Interior Spread" />
                        ) : (
                          <span className="text-gray-400 text-sm tracking-widest uppercase">Full Width Image – 16:9</span>
                        )}
                      </div>
                    </div>

                    {/* Text Section */}
                    <div className="max-w-[720px] mx-auto mb-24">
                      <p className="text-lg leading-[1.8] mb-6 font-spectral text-gray-800">
                        Created through repeated journeys and long periods of immersion, this book documents a living Islamic presence embedded within China's vast cultural landscape. Moving across regions and communities, the work reflects an encounter with traditions shaped by centuries of history, migration, and spiritual practice.
                      </p>
                      <p className="text-lg leading-[1.8] font-spectral text-gray-800">
                        The photographs reveal a civilization expressed through architecture, ritual, daily life, and human connection, observed at a moment of profound change. Together, they form a sustained visual meditation on continuity and fragility, offering rare insight into a cultural world often unseen, yet deeply rooted in place and belief.
                      </p>
                    </div>

                    {/* Image Pair */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                      <div className="w-full aspect-[4/3] bg-gray-200 flex items-center justify-center overflow-hidden">
                        {selectedProduct.galleryImages && selectedProduct.galleryImages[1] ? (
                          <img src={selectedProduct.galleryImages[1]} className="w-full h-full object-cover" alt="Pair 1" />
                        ) : (
                          <span className="text-gray-400 text-sm tracking-widest uppercase">Image – 4:3</span>
                        )}
                      </div>
                      <div className="w-full aspect-[4/3] bg-gray-200 flex items-center justify-center overflow-hidden">
                        {selectedProduct.galleryImages && selectedProduct.galleryImages[2] ? (
                          <img src={selectedProduct.galleryImages[2]} className="w-full h-full object-cover" alt="Pair 2" />
                        ) : (
                          <span className="text-gray-400 text-sm tracking-widest uppercase">Image – 4:3</span>
                        )}
                      </div>
                    </div>

                    {/* Pullquote */}
                    <div className="max-w-[720px] mx-auto py-16 border-y border-gray-200 my-24">
                      <blockquote className="font-serif text-[clamp(1.375rem,3vw,1.625rem)] italic leading-[1.6] text-center text-gray-900 mb-8">
                        "China did not reveal itself all at once. It unfolded through years of walking, waiting, and listening, until the images felt less like photographs and more like encounters."
                      </blockquote>
                      <cite className="block text-center text-sm not-italic uppercase tracking-widest text-gray-500">— Peter Sanders</cite>
                    </div>

                    {/* Full Width Image (Signature) */}
                    <div className="mb-16">
                      <div className="w-full aspect-[3/2] bg-gray-200 flex items-center justify-center overflow-hidden">
                        {selectedProduct.galleryImages && selectedProduct.galleryImages[3] ? (
                          <img src={selectedProduct.galleryImages[3]} className="w-full h-full object-cover" alt="Signature" />
                        ) : (
                          <span className="text-gray-400 text-sm tracking-widest uppercase">Signature Image – 3:2</span>
                        )}
                      </div>
                    </div>

                    {/* Text Section */}
                    <div className="max-w-[720px] mx-auto mb-24">
                      <p className="text-lg leading-[1.8] font-spectral text-gray-800">
                        Printed on archival papers and bound in cloth, this edition has been produced to museum standards. The book itself becomes an object worthy of the images it contains—something to be held, considered, and returned to over time.
                      </p>
                    </div>

                    {/* Narrow Centered Image */}
                    <div className="max-w-[480px] mx-auto mb-24">
                      <div className="w-full aspect-[2/3] bg-gray-200 flex items-center justify-center overflow-hidden">
                        <span className="text-gray-400 text-sm tracking-widest uppercase">Portrait Image – 2:3</span>
                      </div>
                    </div>

                    {/* Text Section */}
                    <div className="max-w-[720px] mx-auto mb-24">
                      <p className="text-lg leading-[1.8] font-spectral text-gray-800">
                        The project was shaped in close companionship with the calligrapher Haji Noor Deen, who travelled alongside Peter Sanders across vast stretches of China. Though they did not share a spoken language, a deep understanding emerged through shared experience, faith, and attentiveness to place. This bond finds visual expression throughout the book, where Haji Noor Deen's calligraphy appears not as ornament, but as a parallel language, echoing and extending the photographic work through gesture, rhythm, and meaning.
                      </p>
                    </div>

                    {/* Full Width Image (Book Interior) */}
                    <div className="mb-24">
                      <div className="w-full aspect-[16/9] bg-gray-200 flex items-center justify-center overflow-hidden">
                        <span className="text-gray-400 text-sm tracking-widest uppercase">Book Interior – 16:9</span>
                      </div>
                    </div>


                    {/* Book Details */}
                    <section className="max-w-[720px] mx-auto py-16 border-t border-gray-200 mt-24">
                      <h2 className="font-serif text-sm font-medium tracking-[0.15em] uppercase text-gray-500 mb-8">Publication Details</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                        {[
                          { label: "Format", value: "Cloth-bound hardcover" },
                          { label: "Pages", value: "384 pages" },
                          { label: "Dimensions", value: "305 × 254 mm" },
                          { label: "Photographs", value: "312 duotone plates" },
                          { label: "Edition", value: "First edition, 2024" },
                          { label: "ISBN", value: "978-0-000000-00-0" }
                        ].map((detail, idx) => (
                          <div key={idx}>
                            <div className="text-xs tracking-[0.1em] uppercase text-gray-500 mb-1">{detail.label}</div>
                            <div className="font-serif text-lg text-gray-900">{detail.value}</div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Final Image */}
                    <div className="mb-24">
                      <div className="w-full aspect-[3/2] bg-gray-200 flex items-center justify-center overflow-hidden">
                        <span className="text-gray-400 text-sm tracking-widest uppercase">Closing Image – 3:2</span>
                      </div>
                    </div>

                    {/* CTA Section */}
                    <section className="max-w-[720px] mx-auto mt-24 pt-16 border-t border-gray-200 text-center">
                      <p className="text-base text-gray-500 mb-8">
                        Secure your copy of this limited edition masterpiece.
                      </p>
                      <div className="flex flex-col items-center gap-6 mb-8">
                        <label className="text-sm tracking-widest uppercase text-gray-500">Quantity</label>
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => setCartQuantity(Math.max(1, cartQuantity - 1))}
                            className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors bg-white text-xl font-light"
                          >
                            -
                          </button>
                          <span className="w-16 text-center font-serif text-2xl">{cartQuantity}</span>
                          <button
                            onClick={() => setCartQuantity(cartQuantity + 1)}
                            className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors bg-white text-xl font-light"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button className="bg-gray-900 text-white py-5 px-12 hover:bg-gray-700 transition-colors font-light text-lg uppercase tracking-widest w-full md:w-auto">
                        Add to Cart • £{selectedProduct.price * cartQuantity}
                      </button>
                    </section>

                  </div>
                ) : (
                  // Original Product Layout for other items
                  <>
                    {/* Product image */}
                    <div className="sticky top-24 h-fit">
                      {selectedProduct.image ? (
                        <div
                          className={`w-full aspect-square relative shadow-xl overflow-hidden bg-gray-100 ${selectedProduct.galleryImages ? 'cursor-pointer group' : ''}`}
                          onClick={() => {
                            if (selectedProduct.galleryImages) {
                              setLightboxImage({
                                imageUrl: selectedProduct.galleryImages[0],
                                images: selectedProduct.galleryImages,
                                currentIndex: 0
                              });
                              setLightboxOpen(true);
                            }
                          }}
                        >
                          <img
                            src={selectedProduct.image}
                            alt={selectedProduct.title}
                            className="absolute inset-0 w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${selectedProduct.color} flex items-center justify-center text-white/20 text-lg font-light">Product Image</div>`;
                            }}
                          />
                          {selectedProduct.galleryImages && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                              <div className="bg-white/90 text-gray-900 px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 text-sm font-light">
                                {selectedProduct.title.includes("Heaven, Earth") ? "View More" : "View Preview"}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className={`aspect-square w-full bg-gradient-to-br ${selectedProduct.color} shadow-xl flex items-center justify-center`}>
                          <div className="text-white/20 text-lg font-light">Product Image</div>
                        </div>
                      )}
                    </div>

                    {/* Product details */}
                    <div>
                      <div className="mb-8">
                        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">{selectedProduct.type}</p>
                        <h1 className="text-4xl md:text-5xl font-light mb-3 leading-tight">{selectedProduct.title}</h1>
                        {selectedProduct.subtitle && (
                          <p className="text-xl text-gray-600 font-light mb-8">{selectedProduct.subtitle}</p>
                        )}

                        <div className="text-3xl font-light mb-8">
                          {selectedProduct.type === 'Limited Print' && selectedProduct.sizes ? (
                            `£${selectedProduct.sizes.find(s => s.name === selectedSize)?.price || selectedProduct.price}`
                          ) : selectedProduct.onSale ? (
                            <div className="flex items-center gap-4">
                              <span className="line-through text-2xl text-gray-400">£{selectedProduct.originalPrice}</span>
                              <span className="text-red-600">£{selectedProduct.price}</span>
                            </div>
                          ) : (
                            `£${selectedProduct.price}`
                          )}
                        </div>
                      </div>

                      <p className="text-gray-700 font-light mb-8 text-lg leading-relaxed">
                        {selectedProduct.description}
                      </p>

                      {selectedProduct.type === 'Limited Print' && selectedProduct.sizes && (
                        <div className="mb-8">
                          <label className="block text-base font-light mb-4">Select Size</label>
                          <div className="space-y-3">
                            {selectedProduct.sizes.map((size) => (
                              <button
                                key={size.name}
                                onClick={() => setSelectedSize(size.name)}
                                className={`w-full text-left px-6 py-4 border-2 transition-all ${selectedSize === size.name
                                  ? 'border-gray-900 bg-gray-50'
                                  : 'border-gray-200 hover:border-gray-400'
                                  }`}
                              >
                                <div className="flex justify-between items-center">
                                  <span className="font-light text-lg">{size.label}</span>
                                  <span className="font-light text-lg">£{size.price}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mb-8">
                        <label className="block text-base font-light mb-4">Quantity</label>
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => setCartQuantity(Math.max(1, cartQuantity - 1))}
                            className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                          >
                            <Minus className="w-5 h-5" />
                          </button>
                          <span className="w-16 text-center font-light text-xl">{cartQuantity}</span>
                          <button
                            onClick={() => setCartQuantity(cartQuantity + 1)}
                            className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                          >
                            <Plus className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      <button className="w-full bg-gray-900 text-white py-5 hover:bg-gray-700 transition-colors font-light text-lg mb-8 flex items-center justify-center gap-3">
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </button>

                      <div className="border-t border-gray-200 pt-8">
                        <h3 className="text-base font-light mb-4 uppercase tracking-wider text-gray-600">Product Details</h3>
                        <ul className="space-y-3 text-base text-gray-700 font-light">
                          {selectedProduct.specs.map((spec, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <span className="text-gray-400 mt-1">•</span>
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

      {
        currentPage === 'foundation' && (
          <div className="bg-white min-h-screen">
            {/* Hero - Full Screen Image using the provided URL */}
            <div
              className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden"
              style={{
                opacity: Math.max(0, 1 - (scrollY / (window.innerHeight * 0.6))),
                visibility: scrollY > window.innerHeight ? 'hidden' : 'visible'
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  transform: `scale(${1 + (scrollY / window.innerHeight) * 0.05})`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                <img
                  src="https://res.cloudinary.com/df1qocyat/image/upload/v1768517584/Screenshot_2026-01-15_at_2.30.15_PM_e6dkut.png"
                  alt="Peter Sanders Foundation"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Scroll Indicator */}
            <div
              className={`fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 transition-opacity duration-500 ${scrollY > 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/80 drop-shadow-md font-sans">Scroll</span>
              <div className="w-px h-10 bg-gradient-to-b from-white/80 to-transparent animate-pulse" />
            </div>

            {/* Hero Spacer */}
            <div className="h-screen" />

            {/* Main Content */}
            <main className="relative z-20 bg-white">
              {/* Intro */}
              <section className="py-32 md:py-48 px-8 md:px-16 text-center max-w-4xl mx-auto">
                <p className="font-serif text-2xl md:text-3xl font-light leading-relaxed text-gray-900 tracking-wide">
                  Supporting photographers whose work deepens understanding across <em className="text-[#8b7355] not-italic">cultures</em>, <em className="text-[#8b7355] not-italic">traditions</em>, <em className="text-[#8b7355] not-italic">faith</em>, <em className="text-[#8b7355] not-italic">identity</em>, and <em className="text-[#8b7355] not-italic">human connection</em>. Through grants, mentorship, exhibitions, and education, we help artists document lived experience with care and integrity.
                </p>
              </section>

              {/* Initiative Sections */}
              {[
                {
                  title: "Grants",
                  image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768593663/red_DSC_0703_pcyv7y.jpg",
                  text: "We support photographers whose work deepens understanding across cultures, traditions, faith, identity, and human connection. Through grants, mentorship, exhibitions, and education, we help artists document lived experience with care and integrity. Our focus is long term stewardship, ethical storytelling, and access to resources that sustain practice. By amplifying diverse voices and preserving visual histories, we foster empathy, dialogue, and shared meaning, encouraging images that bridge communities and invite reflection across generations, grounded in respect, curiosity, responsibility, and enduring cultural memory."
                },
                {
                  title: "Digital Archive",
                  image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768593663/201610_JFPA_0632-1920px-2_puawmb.jpg",
                  text: "At the heart of the Foundation lies a remarkable photographic archive spanning more than five decades. Beginning in the cultural ferment of the late 1960s and extending across the Islamic world, it includes images from Africa, the Middle East, South Asia, and beyond. This body of work reflects a lifelong journey of observation and spiritual inquiry, documenting people and places with intimacy and respect. It is not historical, but a living archive shaping how cultures are seen, understood, and remembered."
                },
                {
                  title: "Masterclass",
                  image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768593663/201610_JFPA_0591-1920px_y1wcxm.jpg",
                  text: "Preserving and sharing Peter’s photography and storytelling expertise through both online and in-person learning. Digitally, this includes courses, talks, and archival materials accessible worldwide. In real life, it extends to workshops, exhibitions, and guided experiences that foster direct mentorship and community. Together, these online and IRL pathways emphasize craft, ethics, patience, and seeing with intention, ensuring knowledge is not only preserved but actively practiced, shared across cultures, and passed on through meaningful, human connection."
                },
                {
                  title: "Exhibition",
                  image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768593663/A_5EgKJYVg6GevCf0CfaNKWtNhz8YfzRRIP0TorVL8w_copy_k4ve3o.jpg",
                  text: "An immersive experience bringing Peter Sanders’ work to life through augmented reality and interactive installations. Visitors encounter photographs layered with sound, movement, and narrative, revealing stories behind the images. AR elements allow deeper exploration of context, technique, and meaning, while physical installations invite reflection and presence. Designed for galleries, public spaces, and traveling exhibitions, the experience bridges archive and audience, transforming still images into living encounters that engage the senses and foster lasting cultural understanding across generations and global communities."
                }
              ].map((item, index) => (
                <section
                  key={index}
                  id={item.title.toLowerCase().replace(' ', '-')}
                  className="min-h-screen py-24 md:py-32 px-8 md:px-16 flex flex-col justify-center relative border-t border-gray-900/10 first:border-t-0"
                >
                  <div className={`max-w-[1400px] mx-auto w-full grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-24 items-start ${index % 2 !== 0 ? 'md:!grid-cols-[1.5fr_1fr]' : ''}`}>

                    {/* Header Side */}
                    <div className={`sticky top-32 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                      <span className="font-serif text-xs tracking-[0.3em] text-gray-500 mb-6 block">0{index + 1}</span>
                      <h2 className="font-serif text-5xl md:text-7xl font-light tracking-wide uppercase leading-tight text-gray-900">{item.title}</h2>
                      <div className="w-[60px] h-px bg-[#8b7355] opacity-50 my-12" />
                    </div>

                    {/* Content Side */}
                    <div className={`pt-2 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                      <p className="text-lg leading-loose text-gray-600 mb-12 font-light font-sans">
                        {item.text}
                      </p>
                      <div className="w-full aspect-[16/10] bg-[#f8f7f5] border border-gray-900/10 flex items-center justify-center relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#8b7355]/5 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </main>
          </div>
        )
      }

      {
        currentPage === 'exhibitions' && (
          <div className="pt-24 pb-24">
            {/* Exhibition Gallery Carousel */}
            {/* Exhibition Gallery Carousel */}
            <div className="relative h-[500px] mb-16 overflow-hidden bg-gray-100">
              {exhibitionImages.map((url, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === currentExhibitionSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img
                    src={url}
                    alt={`Exhibition ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              ))}

              {/* Navigation arrows */}



            </div>

            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Exhibitions</h1>
              </div>

              <div className="grid md:grid-cols-2 gap-16">
                {/* 2026 Section */}
                <div>
                  <h2 className="text-3xl font-light mb-8">2026</h2>

                  <div className="space-y-8">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">February 14 – April 18</p>
                      <h3 className="text-xl font-normal mb-1 underline">Wall House Museum</h3>
                      <p className="text-gray-700">Gustavia, Saint Barthélemy</p>
                      <p className="text-gray-600 italic">Utopia</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-2">January 22 - March 21</p>
                      <h3 className="text-xl font-normal mb-1 underline">Jackson Fine Art</h3>
                      <p className="text-gray-700">Atlanta, US</p>
                      <p className="text-gray-600 italic">Altered Gaze</p>
                    </div>
                  </div>
                </div>

                {/* Additional years can be added here */}
                <div>
                  <h2 className="text-3xl font-light mb-8">2025</h2>

                  <div className="space-y-8">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">October 15 - December 20</p>
                      <h3 className="text-xl font-normal mb-1 underline">Islamic Art Museum</h3>
                      <p className="text-gray-700">Kuala Lumpur, Malaysia</p>
                      <p className="text-gray-600 italic">Sacred Journeys</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-2">June 5 - August 30</p>
                      <h3 className="text-xl font-normal mb-1 underline">British Museum</h3>
                      <p className="text-gray-700">London, UK</p>
                      <p className="text-gray-600 italic">Meetings with Mountains</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'interviews' && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Interviews and Features</h1>
                <p className="text-lg text-gray-600 font-light">
                  Selected interviews, articles, and media appearances
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">BBC World Service • 2024</p>
                  <h3 className="text-xl font-light mb-4">A Life Behind the Lens</h3>
                  <p className="text-gray-600 font-light mb-4">
                    In-depth conversation about six decades documenting Islamic culture and spirituality
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Listen to Interview →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">The Guardian • 2023</p>
                  <h3 className="text-xl font-light mb-4">Capturing Faith Across Continents</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Feature on the new book and reflections on a photographic journey
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Article →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">Al Jazeera • 2023</p>
                  <h3 className="text-xl font-light mb-4">The Art of Seeing: A Masterclass</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Documentary following Peter's photography workshops across the Muslim world
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Watch Documentary →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">Aramco World • 2022</p>
                  <h3 className="text-xl font-light mb-4">When the Mountains Trust You</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Profile exploring Peter's unique approach to spiritual photography
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Profile →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">National Geographic • 2021</p>
                  <h3 className="text-xl font-light mb-4">Documenting the Silk Road</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Feature story on decades of photographing Central Asian Muslim communities
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Story →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">TED Talks • 2020</p>
                  <h3 className="text-xl font-light mb-4">Photography as Cultural Bridge</h3>
                  <p className="text-gray-600 font-light mb-4">
                    TEDx talk on using photography to foster understanding between cultures
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Watch Talk →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'contact' && (
          <div className="pt-24 pb-24">
            <div className="max-w-4xl mx-auto px-6">
              <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Contact Us</h1>
                <p className="text-lg text-gray-600 font-light">
                  Get in touch for inquiries, workshops, exhibitions, or print purchases
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div>
                  <h3 className="text-xl font-light mb-4">General Inquiries</h3>
                  <p className="text-gray-600 font-light mb-2">Email: info@petersanders.com</p>

                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Workshop Inquiries</h3>
                  <p className="text-gray-600 font-light mb-2">Email: workshops@petersanders.com</p>
                  <p className="text-gray-600 font-light">Learn about The Art of Seeing workshops</p>
                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Print Sales</h3>
                  <p className="text-gray-600 font-light mb-2">Email: prints@petersanders.com</p>
                  <p className="text-gray-600 font-light">Limited edition fine art prints</p>
                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Exhibition and Licensing</h3>
                  <p className="text-gray-600 font-light mb-2">Email: exhibitions@petersanders.com</p>
                  <p className="text-gray-600 font-light">Curatorial and licensing requests</p>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-2xl font-light mb-6">Send us a message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-light mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Subject</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Message</label>
                    <textarea
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none resize-none"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gray-900 text-white py-4 hover:bg-gray-700 transition-colors font-light"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )
      }

      {
        lightboxOpen && lightboxImage && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-50">
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl max-h-[90vh] relative w-full h-full flex items-center justify-center">
              {lightboxImage.images ? (
                // Carousel Logic for Multiple Images
                <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                  <img
                    src={lightboxImage.images[lightboxImage.currentIndex]}
                    alt="Gallery"
                    className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                  />

                  {/* Navigation Buttons for Carousel */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage(prev => ({
                        ...prev,
                        currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
                      }));
                    }}
                    className="absolute left-4 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-sm transition-colors"
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage(prev => ({
                        ...prev,
                        currentIndex: (prev.currentIndex + 1) % prev.images.length
                      }));
                    }}
                    className="absolute right-4 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-sm transition-colors"
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>

                  {/* Dots Indicator */}
                  <div className="absolute bottom-4 flex gap-2 justify-center w-full">
                    {lightboxImage.images.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${idx === lightboxImage.currentIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                // Single Image Logic (Existing)
                <>
                  {lightboxImage.imageUrl ? (
                    <img
                      src={lightboxImage.imageUrl}
                      alt={lightboxImage.title || "Gallery Image"}
                      className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <div
                      className={`w-[80vw] max-w-4xl aspect-square bg-gradient-to-br ${lightboxImage.color} shadow-2xl`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        )
      }

      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-light mb-4">Navigate</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('work')} className="hover:opacity-70 transition-opacity">Portfolio</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:opacity-70 transition-opacity">About</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Shop</button></li>
                <li><button onClick={() => navigateTo('foundation')} className="hover:opacity-70 transition-opacity">Foundation</button></li>
                <li><button onClick={() => navigateTo('exhibitions')} className="hover:opacity-70 transition-opacity">Exhibitions</button></li>
                <li><button onClick={() => navigateTo('interviews')} className="hover:opacity-70 transition-opacity">Interviews</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:opacity-70 transition-opacity">Contact Us</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Collections</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                {collections.slice(0, 4).map((collection) => (
                  <li key={collection.id}>
                    <button
                      onClick={() => navigateTo('collection', collection)}
                      className="hover:opacity-70 transition-opacity text-left"
                    >
                      {collection.name}
                    </button>
                  </li>
                ))}
                <li className="pt-2">
                  <button
                    onClick={() => navigateTo('work')}
                    className="hover:opacity-70 transition-opacity text-left font-normal"
                  >
                    View All Collections →
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Shop</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Books</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Fine Art Prints</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">All Products</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Stay Connected</h3>
              <p className="text-sm font-light opacity-80 mb-4">
                Subscribe to receive updates
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:border-white/40"
                />
                <button className="bg-white text-gray-900 px-6 py-2 text-sm hover:bg-gray-200 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm font-light opacity-60">
            <p>© 2026 Peter Sanders Photography. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div >
  );
};

export default PeterSandersWebsite;