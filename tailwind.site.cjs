module.exports = {
      content: ['./index.html','./server/studio.mjs','./pages/enquiry.mjs'],
      theme: {
        extend: {
          colors: {
            brandblue: {
              950: '#051C42',
              900: '#0B3D91',
              800: '#0F4DB5',
              700: '#0066CC',
              500: '#0088E8',
              100: '#E8F3FF',
            },
            brandgreen: {
              700: '#1F7A1F',
              600: '#2EAA2E',
              500: '#4BB543',
              400: '#70C12C',
              100: '#EAF9EA',
            },
            surface: '#DCEBFA',
          },
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
          },
        },
      },
    };
