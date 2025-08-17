const supabase = require('../supabase/client');

exports.getAllCommandes = async (req, res) => {
  const { data, error } = await supabase
    .from('commandes')
    .select('*')
    .order('date_commande', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.createCommande = async (req, res) => {
  const { article_id, device_id } = req.body;
  const { data, error } = await supabase
    .from('commandes')
    .insert([{ article_id, device_id }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
};

exports.getCommandeById = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('commandes')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return res.status(404).json({ error: 'Commande non trouvée' });
  res.json(data);
};

exports.deleteCommande = async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase
    .from('commandes')
    .delete()
    .eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Commande supprimée' });
};

exports.deleteAllCommandesByDevice = async (req, res) => {
  const { device_id } = req.params;
  const { error } = await supabase
    .from('commandes')
    .delete()
    .eq('device_id', device_id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Historique supprimé' });
};
