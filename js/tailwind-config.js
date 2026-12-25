tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                display: ['"Fredoka"', 'sans-serif'],
            },
            colors: {
                fege: {
                    yellow: '#FACC15', // Kuning cerah dominan
                    amber: '#EAB308',  // Kuning hangat untuk hover/aksen
                    light: '#FEF9C3',  // Kuning lembut untuk background card
                    black: '#121212',  // Hitam pekat untuk kontras tinggi
                    dark: '#1F1F1F',
                }
            },
            boxShadow: {
                'brutal': '4px 4px 0px 0px #121212',
                'brutal-lg': '6px 6px 0px 0px #121212',
                'brutal-sm': '2px 2px 0px 0px #121212',
            }
        }
    }
}
