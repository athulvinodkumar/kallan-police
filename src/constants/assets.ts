import { RoleColor, RoleType } from '../types/game';

export const GAME_IMAGES = {
  HERO: '/src/assets/images/kerala_village_hero_1796560043193.jpg',
  INDIE_VILLAGE: '/src/assets/images/indie_village_bg.jpg',
  POLICE: '/src/assets/images/role_police_1796560044247.jpg',
  KALLAN: '/src/assets/images/role_kallan_1796560044879.jpg',
  CITIZEN: '/src/assets/images/role_citizen_1796560044666.jpg',
  CARD_BACK: '/src/assets/images/card_back_kerala_1796560044478.jpg',
  VICTORY_POLICE: '/src/assets/images/victory_police_1796560045948.jpg',
  AVATAR_JASMINE: '/src/assets/images/avatar_jasmine_woman_1796560589209.jpg',
  AVATAR_CHAI: '/src/assets/images/avatar_chai_uncle_1796560590258.jpg',
  AVATAR_AMMAMMA: '/src/assets/images/avatar_ammamma_1796560590712.jpg',
  AVATAR_COLLEGE: '/src/assets/images/avatar_college_guy_1796560593502.jpg',
  AVATAR_DRUMMER: '/src/assets/images/avatar_chenda_drummer_1796560591849.jpg',
  AVATAR_SCHOLAR: '/src/assets/images/avatar_scholar_girl_1796560593447.jpg',
} as const;

export interface ProfileAvatar {
  index: number;
  id: string;
  label: string;
  src: string;
  cropClass: string;
}

export const PROFILE_AVATARS: ProfileAvatar[] = [
  {
    index: 0,
    id: 'college-star',
    label: 'Campus Star',
    src: GAME_IMAGES.AVATAR_COLLEGE,
    cropClass: 'object-cover object-top scale-105',
  },
  {
    index: 1,
    id: 'mullappoo',
    label: 'Mullappoo',
    src: GAME_IMAGES.AVATAR_JASMINE,
    cropClass: 'object-cover object-[50%_22%] scale-110',
  },
  {
    index: 2,
    id: 'chenda-beat',
    label: 'Chenda Beat',
    src: GAME_IMAGES.AVATAR_DRUMMER,
    cropClass: 'object-cover object-[48%_28%] scale-105',
  },
  {
    index: 3,
    id: 'bookworm',
    label: 'Bookworm',
    src: GAME_IMAGES.AVATAR_SCHOLAR,
    cropClass: 'object-cover object-[50%_28%] scale-105',
  },
  {
    index: 4,
    id: 'chayakada',
    label: 'Chayakada',
    src: GAME_IMAGES.AVATAR_CHAI,
    cropClass: 'object-cover object-[50%_26%] scale-105',
  },
  {
    index: 5,
    id: 'ammamma',
    label: 'Ammamma',
    src: GAME_IMAGES.AVATAR_AMMAMMA,
    cropClass: 'object-cover object-[50%_28%] scale-105',
  },
  {
    index: 6,
    id: 'inspector',
    label: 'Inspector',
    src: GAME_IMAGES.POLICE,
    cropClass: 'object-cover object-[50%_18%] scale-125',
  },
  {
    index: 7,
    id: 'kasavu-elder',
    label: 'Kasavu Elder',
    src: GAME_IMAGES.CITIZEN,
    cropClass: 'object-cover object-[50%_26%] scale-[1.9]',
  },
  {
    index: 8,
    id: 'village-rogue',
    label: 'Village Rogue',
    src: GAME_IMAGES.KALLAN,
    cropClass: 'object-cover object-[48%_42%] scale-[1.85]',
  },
  {
    index: 9,
    id: 'town-crier',
    label: 'Town Crier',
    src: GAME_IMAGES.HERO,
    cropClass: 'object-cover object-[20%_46%] scale-[2.6]',
  },
];

export function getProfileAvatar(index: number): ProfileAvatar {
  const safeIdx =
    ((index % PROFILE_AVATARS.length) + PROFILE_AVATARS.length) %
    PROFILE_AVATARS.length;
  return PROFILE_AVATARS[safeIdx];
}

export interface CitizenRolePreset {
  presetId: string;
  name: string;
  points: number;
  color: RoleColor;
  icon: string;
  description: string;
}

export const CITIZEN_ROLE_PRESETS: CitizenRolePreset[] = [
  {
    presetId: 'village-elder',
    name: 'Village Elder',
    points: 750,
    color: 'mustard',
    icon: 'elderly',
    description: 'Respected elder whose word carries weight during the village debate.',
  },
  {
    presetId: 'informant',
    name: 'Informant',
    points: 600,
    color: 'forest',
    icon: 'visibility',
    description: 'Watches faces closely and drops subtle hints to guide the Police.',
  },
  {
    presetId: 'jester',
    name: 'Jester',
    points: 800,
    color: 'terracotta',
    icon: 'sentiment_very_satisfied',
    description: 'Acts suspicious on purpose to bait the Police into a wrong guess!',
  },
  {
    presetId: 'chai-master',
    name: 'Chai Master',
    points: 650,
    color: 'mustard',
    icon: 'local_cafe',
    description: 'Hears every village rumour over hot tea. Survive to keep your earnings.',
  },
  {
    presetId: 'merchant',
    name: 'Merchant',
    points: 900,
    color: 'mustard',
    icon: 'storefront',
    description: 'Carries village gold. High survival reward if the Police catches Kallan!',
  },
  {
    presetId: 'postman',
    name: 'Postman',
    points: 550,
    color: 'forest',
    icon: 'mail',
    description: 'Knows every doorstep in town. Help narrow down the suspects.',
  },
];

export function getRoleImage(roleType: RoleType): string {
  switch (roleType) {
    case 'police':
      return GAME_IMAGES.POLICE;
    case 'kallan':
      return GAME_IMAGES.KALLAN;
    default:
      return GAME_IMAGES.CITIZEN;
  }
}

export function getRoleColorClasses(color: RoleColor): {
  bg: string;
  text: string;
  containerBg: string;
  containerText: string;
  dotBg: string;
  label: string;
} {
  switch (color) {
    case 'forest':
      return {
        bg: 'bg-primary',
        text: 'text-on-primary',
        containerBg: 'bg-primary-container',
        containerText: 'text-on-primary-container',
        dotBg: 'bg-primary',
        label: 'Forest Green',
      };
    case 'terracotta':
      return {
        bg: 'bg-secondary',
        text: 'text-on-secondary',
        containerBg: 'bg-secondary-container',
        containerText: 'text-on-secondary-container',
        dotBg: 'bg-secondary',
        label: 'Terracotta',
      };
    case 'mustard':
    default:
      return {
        bg: 'bg-tertiary',
        text: 'text-on-tertiary',
        containerBg: 'bg-tertiary-container',
        containerText: 'text-on-tertiary-container',
        dotBg: 'bg-tertiary',
        label: 'Muted Mustard',
      };
  }
}
