import React from 'react';
import './FriendsFeed.css';

const mockFeed = [
  {
    id: 1,
    friendName: 'Aya Shalkar.',
    avatar: 'https://res.cloudinary.com/project-casting/image/upload/v1621466155/EC9948D9-C1A5-4945-B535-3EC1FA2FAE81_cmmr4k.jpg', // новая аватарка
    destination: 'Париж, Франция',
    date: '2025-07-20',
    emotion: '✨ Исполнила мечту — увидела Эйфелеву башню!',
    image: 'https://static01.nyt.com/images/2023/07/01/travel/22hours-paris-tjzf/22hours-paris-tjzf-videoSixteenByNineJumbo1600.jpg', // красивая фотка Парижа
  },
  {
    id: 2,
    friendName: 'Jason Stathom.',
    avatar: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2014/08/05/09/Jason-Statham-Getty.jpg', // новая аватарка
    destination: 'Токио, Япония',
    date: '2025-06-25',
    emotion: '🌸 Попал на фестиваль сакуры!',
    image: 'https://youinjapan.net/tokyo/pics/tokyo-cover.jpg', // Япония
  },
  {
    id: 3,
    friendName: 'Мэттью Макконахи',
    avatar: 'https://icdn.lenta.ru/images/2020/10/19/13/20201019134807554/square_1280_1f999b35a21a3ef58c3d9fa670c27eb1.jpg',
    destination: 'Каппадокия, Турция',
    date: '2025-05-10',
    emotion: '🎈 Полёт на воздушном шаре — незабываемо!',
    image: 'https://img.tourister.ru/files/3/3/6/8/3/6/9/1/5/clones/700_500_fixedwidth.jpg',
  },
];

const FriendsFeed = () => {
  return (
    <div className="friends-feed-container">
      <h2>👥 Лента друзей</h2>
      <div className="feed-list">
        {mockFeed.map((post) => (
          <div className="feed-card" key={post.id}>
            <div className="feed-header">
              <img src={post.avatar} alt="Аватар" className="avatar" />
              <div>
                <h4>{post.friendName}</h4>
                <p className="date">{new Date(post.date).toLocaleDateString()}</p>
              </div>
            </div>

            <img src={post.image} alt={`Фото из ${post.destination}`} className="trip-img" />

            <div className="feed-content">
              <h3>{post.destination}</h3>
              <p className="emotion">{post.emotion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FriendsFeed;
