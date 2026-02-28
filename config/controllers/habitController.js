const supabase = require('../config/supabase');

exports.getHabitStats = async (req, res) => {
  const { data, error } = await supabase
    .from('habits')
    .select('*, completions(*), categories(name, color)');
  
  if (error) return res.status(400).json({ error: error.message });
  
  // Logic to calculate progress visualization data for Recharts
  const stats = data.map(h => ({
    name: h.name,
    completions: h.completions.length,
    streak: h.current_streak
  }));
  
  res.json({ habits: data, stats });
};
