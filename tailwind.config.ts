import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					glow: 'hsl(var(--primary-glow))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				warning: {
					DEFAULT: 'hsl(var(--warning))',
					foreground: 'hsl(var(--warning-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
        // System specific colors
        cpu: "hsl(var(--cpu))",
        "cpu-foreground": "hsl(var(--cpu-foreground))",
        gpu: "hsl(var(--gpu))",
        "gpu-foreground": "hsl(var(--gpu-foreground))",
        ram: "hsl(var(--ram))",
        "ram-foreground": "hsl(var(--ram-foreground))",
        network: "hsl(var(--network))",
        "network-foreground": "hsl(var(--network-foreground))",
        storage: "hsl(var(--storage))",
        "storage-foreground": "hsl(var(--storage-foreground))",
        audio: "hsl(var(--audio))",
        "audio-foreground": "hsl(var(--audio-foreground))",

        // Security & Threat colors
        security: "hsl(var(--security))",
        "security-foreground": "hsl(var(--security-foreground))",
        "security-muted": "hsl(var(--security-muted))",
        "security-card": "hsl(var(--security-card))",
        "security-border": "hsl(var(--security-border))",
        "security-background": "hsl(var(--security-background))",
        "security-accent": "hsl(var(--security-accent))",
        "security-accent-foreground": "hsl(var(--security-accent-foreground))",

        "threat-critical": "hsl(var(--threat-critical))",
        "threat-critical-foreground": "hsl(var(--threat-critical-foreground))",
        "threat-high": "hsl(var(--threat-high))",
        "threat-high-foreground": "hsl(var(--threat-high-foreground))",
        "threat-medium": "hsl(var(--threat-medium))",
        "threat-medium-foreground": "hsl(var(--threat-medium-foreground))",
        "threat-low": "hsl(var(--threat-low))",
        "threat-low-foreground": "hsl(var(--threat-low-foreground))",

        success: "hsl(var(--success))",
        "success-foreground": "hsl(var(--success-foreground))",
        
        // Glossy effects
        'glass-bg': 'hsla(var(--glass-bg))',
        'glass-border': 'hsla(var(--glass-border))',
        'glass-highlight': 'hsla(var(--glass-highlight))',
        'glow-primary': 'hsl(var(--glow-primary))',
        'glow-danger': 'hsl(var(--glow-danger))',
        'glow-success': 'hsl(var(--glow-success))',
        
        // Live indicators
        'live-pulse': 'hsl(var(--live-pulse))',
        'live-warning': 'hsl(var(--live-warning))',
        'live-critical': 'hsl(var(--live-critical))',
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'pulse-glow': {
					'0%, 100%': {
						opacity: '1',
						boxShadow: '0 0 20px hsl(var(--primary) / 0.3)'
					},
					'50%': {
						opacity: '0.8',
						boxShadow: '0 0 30px hsl(var(--primary) / 0.5)'
					}
				},
				'slide-up': {
					from: {
						opacity: '0',
						transform: 'translateY(10px)'
					},
					to: {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'live-pulse': {
					'0%, 100%': { opacity: '1', transform: 'scale(1)' },
					'50%': { opacity: '0.8', transform: 'scale(1.05)' }
				},
				'glow-pulse': {
					'0%, 100%': { boxShadow: 'var(--shadow-glow-primary)' },
					'50%': { boxShadow: 'var(--shadow-glow-danger)' }
				},
				'scan-line': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' }
				},
				'threat-alert': {
					'0%, 100%': { backgroundColor: 'hsl(var(--destructive))' },
					'50%': { backgroundColor: 'hsl(var(--destructive) / 0.7)' }
				},
				// Advanced Landing Page Keyframes
				'gradient-shift': {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'33%': { transform: 'translateY(-10px) rotate(1deg)' },
					'66%': { transform: 'translateY(-5px) rotate(-1deg)' }
				},
				'float-reverse': {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'33%': { transform: 'translateY(10px) rotate(-1deg)' },
					'66%': { transform: 'translateY(5px) rotate(1deg)' }
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in-left': {
					'0%': { opacity: '0', transform: 'translateX(-30px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'fade-in-right': {
					'0%': { opacity: '0', transform: 'translateX(30px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
				'slide-up': 'slide-up 0.3s ease-out',
				'live-pulse': 'live-pulse 2s ease-in-out infinite',
				'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
				'scan-line': 'scan-line 2s linear infinite',
				'threat-alert': 'threat-alert 1s ease-in-out infinite',
				// Advanced Landing Page Animations
				'gradient-shift': 'gradient-shift 3s ease-in-out infinite',
				'float': 'float 3s ease-in-out infinite',
				'float-reverse': 'float-reverse 3s ease-in-out infinite',
				'fade-in-up': 'fade-in-up 0.6s ease-out',
				'fade-in-left': 'fade-in-left 0.6s ease-out',
				'fade-in-right': 'fade-in-right 0.6s ease-out'
			},
			backgroundImage: {
				'gradient-tech': 'var(--gradient-tech)',
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-success': 'var(--gradient-success)',
				'gradient-warning': 'var(--gradient-warning)',
				'gradient-danger': 'var(--gradient-danger)'
			},
			boxShadow: {
				'tech': 'var(--shadow-tech)',
				'glow': 'var(--shadow-glow)',
				'card': 'var(--shadow-card)',
				'glass': 'var(--shadow-glass)',
				'glow-primary': 'var(--shadow-glow-primary)',
				'glow-danger': 'var(--shadow-glow-danger)',
				'glow-success': 'var(--shadow-glow-success)',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
