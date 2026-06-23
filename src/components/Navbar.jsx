import React from "react";
import Button from "./Button";
import { images } from "../assets";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Button
          variant="accent"
          size="md"
          icon={<img src={images.bookmarkIcon} alt="" />}
        >
          احجز مقعدك
        </Button>

        <a href="/" className="navbar__logo" aria-label="OpoFinance — الصفحة الرئيسية">
          <img src={images.opofinanceLogo} alt="OpoFinance" />
        </a>
      </div>
    </header>
  );
}
