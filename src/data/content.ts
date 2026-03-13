import { Content } from '../types/cinestream';

export const contentData: Content[] = [
  {
    id: '1',
    title: 'Avengers: Endgame',
    type: 'movie',
    genre: ['Action', 'Adventure', 'Drama'],
    rating: 8.4,
    duration: '3h 1m',
    language: 'English',
    releaseDate: '2019-04-26',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.',
    cast: [
      { id: '1', name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
      { id: '2', name: 'Chris Evans', character: 'Steve Rogers / Captain America', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
      { id: '3', name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isPopular: true,
    isTrending: true
  },
  {
    id: '2',
    title: 'Stranger Things',
    type: 'series',
    genre: ['Drama', 'Fantasy', 'Horror'],
    rating: 8.7,
    duration: '51m per episode',
    language: 'English',
    releaseDate: '2016-07-15',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
    cast: [
      { id: '4', name: 'Millie Bobby Brown', character: 'Eleven', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
      { id: '5', name: 'Finn Wolfhard', character: 'Mike Wheeler', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isTrending: true,
    isPopular: true
  },
  {
    id: '3',
    title: 'Attack on Titan',
    type: 'anime',
    genre: ['Action', 'Drama', 'Fantasy'],
    rating: 9.0,
    duration: '24m per episode',
    language: 'Japanese',
    releaseDate: '2013-04-07',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'Humans are nearly exterminated by giant creatures called Titans. Titans are typically several stories tall, seem to have no intelligence, devour human beings and, worst of all, seem to do it for the pleasure rather than as a food source.',
    cast: [
      { id: '6', name: 'Eren Yeager', character: 'Main Character', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isPopular: true
  },
  {
    id: '4',
    title: 'Squid Game',
    type: 'kdrama',
    genre: ['Drama', 'Thriller', 'Action'],
    rating: 8.0,
    duration: '60m per episode',
    language: 'Korean',
    releaseDate: '2021-09-17',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games. Inside, a tempting prize awaits with deadly high stakes.',
    cast: [
      { id: '7', name: 'Lee Jung-jae', character: 'Seong Gi-hun', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isTrending: true,
    isNewRelease: true
  },
  {
    id: '5',
    title: 'Dune',
    type: 'movie',
    genre: ['Action', 'Adventure', 'Drama'],
    rating: 8.0,
    duration: '2h 35m',
    language: 'English',
    releaseDate: '2021-10-22',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'A noble family becomes embroiled in a war for control over the galaxy\'s most valuable asset while its heir becomes troubled by visions of a dark future.',
    cast: [
      { id: '8', name: 'Timothée Chalamet', character: 'Paul Atreides', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isNewRelease: true
  },
  {
    id: '6',
    title: 'The Crown',
    type: 'series',
    genre: ['Biography', 'Drama', 'History'],
    rating: 8.7,
    duration: '58m per episode',
    language: 'English',
    releaseDate: '2016-11-04',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the twentieth century.',
    cast: [
      { id: '9', name: 'Claire Foy', character: 'Queen Elizabeth II', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isPopular: true
  },
  {
    id: '7',
    title: 'Demon Slayer',
    type: 'anime',
    genre: ['Action', 'Animation', 'Adventure'],
    rating: 8.7,
    duration: '24m per episode',
    language: 'Japanese',
    releaseDate: '2019-04-06',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon slowly.',
    cast: [
      { id: '10', name: 'Tanjiro Kamado', character: 'Main Character', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isTrending: true
  },
  {
    id: '8',
    title: 'Crash Landing on You',
    type: 'kdrama',
    genre: ['Comedy', 'Drama', 'Romance'],
    rating: 8.7,
    duration: '70m per episode',
    language: 'Korean',
    releaseDate: '2019-12-14',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    description: 'A South Korean heiress crash lands in North Korea, and must be secretly protected by a North Korean Special Forces officer.',
    cast: [
      { id: '11', name: 'Hyun Bin', character: 'Ri Jeong-hyeok', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }
    ],
    isPopular: true
  }
];

export const getContentByType = (type: Content['type']) => {
  return contentData.filter(content => content.type === type);
};

export const getContentById = (id: string) => {
  return contentData.find(content => content.id === id);
};

export const getTrendingContent = () => {
  return contentData.filter(content => content.isTrending);
};

export const getPopularContent = () => {
  return contentData.filter(content => content.isPopular);
};

export const getNewReleases = () => {
  return contentData.filter(content => content.isNewRelease);
};