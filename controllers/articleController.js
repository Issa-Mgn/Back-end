const supabase = require('../supabase/client');

exports.getAllArticles = async (req, res) => {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .order('date_publication', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.createArticle = async (req, res) => {
  const { titre, description, prix, categorie, images, whatsapp, details } = req.body;
  const { data, error } = await supabase
    .from('articles')
    .insert([{ titre, description, prix, categorie, images, whatsapp, details }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
};

exports.getArticleById = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return res.status(404).json({ error: 'Article non trouvé' });
  res.json(data);
};

exports.updateArticle = async (req, res) => {
  const { id } = req.params;
  const { titre, description, prix, categorie, images, whatsapp, details } = req.body;
  const { data, error } = await supabase
    .from('articles')
    .update({ titre, description, prix, categorie, images, whatsapp, details })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data[0]);
};

exports.deleteArticle = async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Article supprimé' });
};
