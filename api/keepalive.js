// Supabase無料プランの自動停止を防ぐため、1日1回データベースに軽くアクセスする
module.exports = async (req, res) => {
  try {
    const r = await fetch(
      'https://qwhcwwjleiggtpxvteyg.supabase.co/rest/v1/rpc/get_members',
      {
        method: 'POST',
        headers: {
          apikey: 'sb_publishable_9LzSqmKa_l-2c3fpUGktZw_thsMPSqx',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ p_password: '' })
      }
    );
    res.status(r.ok ? 200 : 500).json({ ok: r.ok, status: r.status });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
};
