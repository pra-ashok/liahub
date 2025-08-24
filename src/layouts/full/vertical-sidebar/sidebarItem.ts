

export interface menu {
    header?: string;
    title?: string;
    icon?: any;
    to?: string;
    chip?: string;
    chipBgColor?: string;
    chipColor?: string;
    chipVariant?: string;
    chipIcon?: string;
    children?: menu[];
    disabled?: boolean;
    type?: string;
    subCaption?: string;
}

const sidebarItem: menu[] = [
    { header: 'Starterkit' },
    {
        title: 'Sample Page',
        icon: 'screencast-2-linear',
        to: '/'
    },
    { header: 'Others' },
    {
        title: 'Menu Level',
        icon:'align-left-outline',
        to: '#',
        children: [
            {
                title: 'Level 1',
                to: '/level1'
            },
            {
                title: 'Level 1',
                to: '/2level',
                children: [
                    {
                        title: 'Level 2',
    
                        to: '/barry'
                    },
                    {
                        title: 'Level 2',
    
                        to: '/2.2level',
                        children: [
                            {
                                title: 'Level 3',
            
                                to: '/barry'
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        title: 'Disabled',
        icon: 'close-square-linear',
        disabled: true,
        to: '/materialpro'
    },
    {
        title: 'Sub Caption',
        icon: 'stars-outline',
        subCaption: 'This is the subtitle',
        to: '/materialpro'
    },
    {
        title: 'Chip',
        icon: 'cup-star-outline',
        chip: '9',
        chipColor: 'surface',
        chipBgColor: 'secondary',
        to: '/materialpro'
    },
    {
        title: 'Outlined',
        icon: 'sticker-smile-circle-2-outline',
        chip: 'outline',
        chipColor: 'secondary',
        chipVariant: 'outlined',
        to: '/materialpro'
    },
    {
        title: 'External Link',
        icon: 'star-fall-minimalistic-2-broken',
        to: '/modernize',
        type: 'external'
    }
];

export default sidebarItem;
