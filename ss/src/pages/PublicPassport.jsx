import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './publicPassport.css';

const PublicPassport = () => {
  const { id } = useParams();

  const [likes, setLikes] = useState([12, 8]);
  const [comments, setComments] = useState([[], []]);
  const [newComment, setNewComment] = useState(['', '']);

  const passport = {
    username: 'anuar_na',
    bio: 'Люблю путешествовать, исследовать мир и сохранять воспоминания.',
    avatar: 'https://img.goodfon.ru/wallpaper/big/3/7e/bmw-bmw-5-bmw-e60-bmw-525-bmw5-black-bmw-bmw-black-chernyi-c.webp',
    trips: [
      { title: 'Италия 2024', description: 'Рим, Флоренция, Венеция' },
      { title: 'Япония 2023', description: 'Токио, Киото, Осака' },
    ],
    achievements: ['🌍 10 стран', '📸 200+ фото', '🗺️ 5 маршрутов'],
    gallery: [
      'https://lh3.googleusercontent.com/proxy/998ssKqT3GjryYQIBg7FLxy-miolApTeL9mtUMpLzPrU1zxzGjUY8TjhInw4BhBU-e3HeChZAXuGa4P4Thaj-EBqx1b02qy9gOXL',
      'https://www.bgoperator.ru/pr_img/1000512/20230322/72350133/Depositphotos_7978320_XL.jpg',
      'https://ethnomir.ru/upload/medialibrary/5ed/monako_1.jpg',
    ],
  };

  const handleLike = (index) => {
    const updatedLikes = [...likes];
    updatedLikes[index] += 1;
    setLikes(updatedLikes);
  };

  const handleCommentSubmit = (index) => {
    const updatedComments = [...comments];
    if (newComment[index].trim()) {
      updatedComments[index].push(newComment[index]);
      setComments(updatedComments);

      const updatedNewComment = [...newComment];
      updatedNewComment[index] = '';
      setNewComment(updatedNewComment);
    }
  };

  return (
    <div className="public-passport">
      <div className="passport-header">
        <img className="avatar" src={passport.avatar} alt="Avatar" />
        <h1>@{passport.username}</h1>
        <p className="bio">{passport.bio}</p>
        <button className="share-button">🔗 Поделиться</button>
      </div>

      <div className="passport-achievements">
        <h3>🏆 Достижения</h3>
        <ul>
          {passport.achievements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="passport-trips">
        <h3>✈️ Путешествия</h3>
        {passport.trips.map((trip, index) => (
          <div key={index} className="trip-card">
            <h4>{trip.title}</h4>
            <p>{trip.description}</p>

            <div className="trip-actions">
              <button onClick={() => handleLike(index)} className="like-btn">
                ❤️ {likes[index]}
              </button>
            </div>

            <div className="comments-section">
              <input
                type="text"
                placeholder="Оставьте комментарий..."
                value={newComment[index]}
                onChange={(e) => {
                  const updated = [...newComment];
                  updated[index] = e.target.value;
                  setNewComment(updated);
                }}
              />
              <button onClick={() => handleCommentSubmit(index)} className="comment-btn">💬</button>
              <ul className="comments-list">
                {comments[index].map((comment, i) => (
                  <li key={i}>{comment}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="passport-gallery">
        <h3>🖼️ Галерея воспоминаний</h3>
        <div className="gallery-grid">
          {passport.gallery.map((img, index) => (
            <img key={index} src={img} alt={`trip ${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicPassport;
