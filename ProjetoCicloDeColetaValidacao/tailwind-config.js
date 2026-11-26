tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                chumbo: {
                    950: '#0d0f12',
                    900: '#12151a',
                    800: '#181c24',
                    700: '#212733',
                    600: '#2e3646',
                    500: '#475369'
                },
                neon: {
                    lime: '#ccff00',
                    limeHover: '#b3e600',
                    blue: '#00f0ff',
                    blueHover: '#00d8e6',
                    purple: '#b700ff'
                }
            },
            boxShadow: {
                'neon-lime': '0 0 15px rgba(204, 255, 0, 0.4), 0 0 30px rgba(204, 255, 0, 0.2)',
                'neon-lime-lg': '0 0 25px rgba(204, 255, 0, 0.6), 0 0 50px rgba(204, 255, 0, 0.3)',
                'neon-blue': '0 0 15px rgba(0, 240, 255, 0.4), 0 0 30px rgba(0, 240, 255, 0.2)',
                'neon-blue-lg': '0 0 25px rgba(0, 240, 255, 0.6), 0 0 50px rgba(0, 240, 255, 0.3)',
            }
        }
    }
}
