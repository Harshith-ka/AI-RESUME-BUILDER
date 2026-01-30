export const templates = [
    {
        id: 'template-executive',
        name: 'Executive Elite',
        thumbnail: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=400&h=560&fit=crop',
        content: {
            objects: [
                {
                    type: 'rect',
                    left: 0, top: 0, width: 794, height: 160, fill: '#0f172a',
                    selectable: false
                },
                {
                    type: 'i-text',
                    text: 'YOUR FULL NAME',
                    left: 397, top: 40, fontSize: 36, fill: '#ffffff', fontWeight: '800', fontFamily: 'Outfit', originX: 'center'
                },
                {
                    type: 'i-text',
                    text: 'Senior Software Architect | Cloud Solutions Expert',
                    left: 397, top: 90, fontSize: 16, fill: '#94a3b8', fontWeight: '500', fontFamily: 'Inter', originX: 'center'
                },
                {
                    type: 'i-text',
                    text: 'PROFESSIONAL EXPERIENCE',
                    left: 50, top: 190, fontSize: 18, fill: '#0f172a', fontWeight: '800', fontFamily: 'Outfit'
                },
                {
                    type: 'rect',
                    left: 50, top: 215, width: 694, height: 3, fill: '#6366f1'
                },
                {
                    type: 'i-text',
                    text: 'Tech Giants Inc. | Lead Developer\n2020 - Present',
                    left: 50, top: 240, fontSize: 14, fill: '#334155', fontWeight: '700', fontFamily: 'Inter'
                },
                {
                    type: 'i-text',
                    text: '• Revolutionized cloud infrastructure reducing costs by 40%.\n• Mentored 15+ junior developers across 3 agile teams.',
                    left: 50, top: 270, fontSize: 13, fill: '#475569', fontFamily: 'Inter', lineHeight: 1.6
                }
            ]
        }
    },
    {
        id: 'template-creative',
        name: 'Creative Spectrum',
        thumbnail: 'https://images.unsplash.com/photo-1522071823991-b9671f30c46f?w=400&h=560&fit=crop',
        content: {
            objects: [
                {
                    type: 'rect',
                    left: 0, top: 0, width: 240, height: 1123, fill: '#f1f5f9',
                    selectable: false
                },
                {
                    type: 'circle',
                    left: 70, top: 50, radius: 50, fill: '#6366f1'
                },
                {
                    type: 'i-text',
                    text: 'CONTACT',
                    left: 40, top: 170, fontSize: 14, fill: '#6366f1', fontWeight: '800', fontFamily: 'Outfit'
                },
                {
                    type: 'i-text',
                    text: 'hello@creative.me\n+1 234 567 890\nportfolio.des',
                    left: 40, top: 195, fontSize: 11, fill: '#475569', fontFamily: 'Inter', lineHeight: 2
                }
            ]
        }
    },
    {
        id: 'template-minimal-premium',
        name: 'Modern Minimalist',
        thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=560&fit=crop',
        content: {
            objects: [
                {
                    type: 'i-text',
                    text: 'JONATHAN DOE',
                    left: 50, top: 60, fontSize: 32, fill: '#1e293b', fontWeight: '800', fontFamily: 'Outfit'
                },
                {
                    type: 'rect',
                    left: 50, top: 105, width: 60, height: 4, fill: '#6366f1'
                },
                {
                    type: 'i-text',
                    text: 'Digital Designer based in London, specializing in interaction design and brand systems.',
                    left: 50, top: 130, fontSize: 16, fill: '#64748b', fontFamily: 'Inter', width: 400
                }
            ]
        }
    }
];
