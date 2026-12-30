import React from 'react'
import { Link } from 'react-router'
import '../style/landing.scss'

const Landing = () => {
    return (
        <div className='landing-page'>
            {/* Decorative Wave Lines */}
            <svg className='landing-wave landing-wave--bottom-left' viewBox='0 0 400 220' fill='none' aria-hidden='true'>
                <path d='M-20 220 C60 120, 140 80, 220 140 C280 185, 330 210, 410 220' stroke='#6b63b5' strokeWidth='1.1' strokeOpacity='0.55' />
                <path d='M-20 210 C65 110, 145 70, 225 130 C285 175, 335 200, 410 215' stroke='#6b63b5' strokeWidth='1' strokeOpacity='0.45' />
                <path d='M-20 200 C70 100, 150 60, 230 120 C290 165, 340 190, 410 208' stroke='#6b63b5' strokeWidth='0.95' strokeOpacity='0.38' />
                <path d='M-20 190 C75 90, 155 50, 235 110 C295 155, 345 180, 410 200' stroke='#6b63b5' strokeWidth='0.9' strokeOpacity='0.3' />
                <path d='M-20 180 C80 80, 160 40, 240 100 C300 145, 350 170, 410 192' stroke='#6b63b5' strokeWidth='0.85' strokeOpacity='0.22' />
            </svg>

            <svg className='landing-wave landing-wave--right' viewBox='0 0 260 520' fill='none' aria-hidden='true'>
                <path d='M260 0 C170 80, 120 160, 170 250 C215 330, 160 420, 260 520' stroke='#6b63b5' strokeWidth='1.1' strokeOpacity='0.55' />
                <path d='M250 0 C155 85, 108 165, 158 255 C203 335, 148 425, 250 520' stroke='#6b63b5' strokeWidth='1' strokeOpacity='0.45' />
                <path d='M240 0 C140 90, 96 170, 146 260 C191 340, 136 430, 240 520' stroke='#6b63b5' strokeWidth='0.95' strokeOpacity='0.36' />
                <path d='M230 0 C125 95, 84 175, 134 265 C179 345, 124 435, 230 520' stroke='#6b63b5' strokeWidth='0.9' strokeOpacity='0.28' />
                <path d='M220 0 C110 100, 72 180, 122 270 C167 350, 112 440, 220 520' stroke='#6b63b5' strokeWidth='0.85' strokeOpacity='0.2' />
            </svg>

            {/* Header */}
            <header className='landing-header'>
                <div className='landing-logo'>
                    <span className='landing-logo__icon'>I</span>
                    <span className='landing-logo__text'>interview ai</span>
                </div>

                <nav className='landing-nav'>
                    <Link to='/login' className='landing-btn landing-btn--ghost'>Login</Link>
                    <Link to='/register' className='landing-btn landing-btn--nav'>Register</Link>
                </nav>
            </header>

            {/* Hero Section */}
            <main className='landing-hero'>
                <h1 className='landing-title'>
                    Build winning<br />
                    AI-powered interview<br />
                    prep plans
                </h1>

                <p className='landing-subtitle'>
                    Upload your resume and target job description to get tailored technical &amp; behavioral questions, skill gap analysis, a day-wise prep plan, and a customized resume PDF.
                </p>

                <div className='landing-cta-group'>
                    <Link to='/register' className='landing-btn landing-btn--cta'>
                        Get Started Free
                    </Link>
                    <Link to='/login' className='landing-btn landing-btn--secondary'>
                        Sign In
                    </Link>
                </div>

                <ul className='landing-features'>
                    <li>&#10003; AI Interview Plan</li>
                    <li>&#10003; Skill Gap Analysis</li>
                    <li>&#10003; Tailored Resume PDF</li>
                </ul>
            </main>
        </div>
    )
}

export default Landing
