const express = require('express');
const cors = require('cors');
require('dotenv').config();

const articleRoutes = require('./routes/articleRoutes');
const commandeRoutes = require('./routes/commandeRoutes');
const favoriRoutes = require('./routes/favoriRoutes');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/articles', articleRoutes);
app.use('/api/commandes', commandeRoutes);
app.use('/api/favoris', favoriRoutes);
app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
