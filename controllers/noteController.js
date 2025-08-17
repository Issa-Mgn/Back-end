const supabase = require('../supabase/client');

exports.getNotesByArticle = async (req, res) => {
  const { article_id } = req.params;
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('article_id', article_id)
    .order('date_note', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.addNote = async (req, res) => {
  const { article_id, device_id, note, commentaire } = req.body;
  const { data, error } = await supabase
    .from('notes')
    .insert([{ article_id, device_id, note, commentaire }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
};
