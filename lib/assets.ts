import portraitImg from '@/lib/nima.jpeg';
import campusImg from '@/src/assets/images/samtse_college_campus_1796133009104.jpg';
import footballImg from '@/src/assets/images/sport_football_1796133009733.jpg';
import basketballImg from '@/src/assets/images/sport_basketball_1796133010146.jpg';
import tennisImg from '@/src/assets/images/sport_tennis_1796133010751.jpg';
import taekwondoImg from '@/src/assets/images/sport_taekwondo_1796133011049.jpg';

export const portfolioAssets = {
  portrait: portraitImg,
  campus: campusImg,
  sports: {
    football: footballImg,
    basketball: basketballImg,
    tennis: tennisImg,
    taekwondo: taekwondoImg,
  },
} as const;
