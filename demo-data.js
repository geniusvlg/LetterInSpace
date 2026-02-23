/**
 * demo-data.js — loaded for static Netlify demo
 *
 * When served by the Express backend, the server injects
 * window.dataFromSubdomain from the database before app.js runs.
 * For the standalone Netlify demo we set it here instead.
 */
window.dataFromSubdomain = {
  template: 'letterinspace',
  data: {
    song: './song.mp3',
    texts: [
      'Valentine này chỉ cần có anh là đủ rồi 🤍',
      'Cảm ơn anh vì luôn ở bên em, dù gần hay xa.',
      'Em yêu anh nhiều hơn những gì em nói ra được.',
      'Anh là món quà đẹp nhất mà em có.',
      'Mong mình sẽ còn rất nhiều Valentine nữa cùng nhau.',
      'Ở đâu cũng được, miễn là có anh.',
      'Happy Valentine\'s Day, tình yêu của em 🖤',
    ],
  },
};
