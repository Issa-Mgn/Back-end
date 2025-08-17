const supabase = require('../supabase/client');

exports.getFavorisByDevice = async (req, res) => {
  const { device_id } = req.params;
  const { data, error } = await supabase
    .from('favoris')
    .select('*')
    .eq('device_id', device_id)
    .order('date_ajout', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.addFavori = async (req, res) => {
  const { article_id, device_id } = req.body;
  const { data, error } = await supabase
    .from('favoris')
    .insert([{ article_id, device_id }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
};

exports.deleteFavori = async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase
    .from('favoris')
    .delete()
    .eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Favori supprimé' });
};

exports.deleteAllFavorisByDevice = async (req, res) => {
  const { device_id } = req.params;
  const { error } = await supabase
    .from('favoris')
    .delete()
    .eq('device_id', device_id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Favoris supprimés' });
};
