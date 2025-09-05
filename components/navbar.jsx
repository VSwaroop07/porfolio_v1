"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuRendered, setIsMenuRendered] = useState(false);
  const menuRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setIsMenuRendered(true);
    } else {
      if (menuRef.current) {
        gsap.to(menuRef.current, {
          x: "100%",
          opacity: 0,
          duration: 0.7,
          ease: "power3.in",
          onComplete: () => {
            setIsMenuRendered(false);
          },
        });
      }
      if (navRef.current) {
        gsap.to(navRef.current, {
          height: "64px", 
          duration: 0.5,
          ease: "power3.inOut",
        });
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (isMenuRendered && menuRef.current) {
      gsap.fromTo(
        menuRef.current,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.6, ease: "power3.out" }
      );
      if (navRef.current) {
        gsap.to(navRef.current, {
          height: "320px", 
          duration: 0.5,
          ease: "power3.inOut",
        });
      }
    }
  }, [isMenuRendered]);

  useEffect(() => {
    const tl = gsap.timeline();
    if (isOpen) {
      tl.to(line1Ref.current, { y: 8, rotate: 45, duration: 0.3 })
        .to(line2Ref.current, { opacity: 0, duration: 0.1 }, "-=0.3")
        .to(line3Ref.current, { y: -8, rotate: -45, duration: 0.3 }, "-=0.3");
    } else {
      tl.to(line1Ref.current, { y: 0, rotate: 0, duration: 0.3 })
        .to(line2Ref.current, { opacity: 1, duration: 0.3 }, "-=0.3")
        .to(line3Ref.current, { y: 0, rotate: 0, duration: 0.3 }, "-=0.3");
    }
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/20 backdrop-blur-lg border-b border-white/30">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-white">Swaroop</h1>

        <ul className="hidden md:flex space-x-6 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-gray-200">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-200">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-gray-200">
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-gray-200">
              Skills
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-gray-200">
              Experience
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-white text-2xl z-50 relative flex flex-col justify-around w-8 h-8 bg-transparent border-none cursor-pointer p-0 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            ref={line1Ref}
            className="w-full h-0.5 bg-white rounded-md"
          ></div>
          <div
            ref={line2Ref}
            className="w-full h-0.5 bg-white rounded-md"
          ></div>
          <div
            ref={line3Ref}
            className="w-full h-0.5 bg-white rounded-md"
          ></div>
        </button>
      </div>

      {isMenuRendered && (
        <div
          ref={menuRef}
          className="flex flex-col items-center justify-center text-xl p-3"
        >
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            Projects
          </a>
          <a
            href="#skills"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            Skills
          </a>
          <a
            href="#experience"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            Experience
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition p-1"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
