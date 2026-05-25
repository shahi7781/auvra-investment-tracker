import { useEffect, useState } from "react";

function App() {
  const emptyForm = {
    month: "",
    date: "",
    niftyAmount: "",
    niftyPrice: "",
    goldAmount: "",
    goldPrice: "",
    midcapAmount: "",
    midcapPrice: "",
    marketNote: "",
    actionTaken: "",
    remarks: "",
  };

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("investmentEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [prices, setPrices] = useState(() => {
    const saved = localStorage.getItem("currentPrices");
    return saved ? JSON.parse(saved) : { nifty: "", gold: "", midcap: "" };
  });

  useEffect(() => {
    localStorage.setItem("investmentEntries", JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem("currentPrices", JSON.stringify(prices));
  }, [prices]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePriceChange = (e) => setPrices({ ...prices, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const addEntry = () => {
    if (!form.month || !form.date) {
      alert("Please enter Month and Date.");
      return;
    }

    const niftyAmount = Number(form.niftyAmount || 0);
    const niftyPrice = Number(form.niftyPrice || 0);
    const niftyUnits = niftyAmount > 0 && niftyPrice > 0 ? niftyAmount / niftyPrice : 0;

    const goldAmount = Number(form.goldAmount || 0);
    const goldPrice = Number(form.goldPrice || 0);
    const goldUnits = goldAmount > 0 && goldPrice > 0 ? goldAmount / goldPrice : 0;

    const midcapAmount = Number(form.midcapAmount || 0);
    const midcapPrice = Number(form.midcapPrice || 0);
    const midcapUnits = midcapAmount > 0 && midcapPrice > 0 ? midcapAmount / midcapPrice : 0;

    if (niftyAmount + goldAmount + midcapAmount <= 0) {
      alert("Please enter at least one investment amount.");
      return;
    }

    if (
      (niftyAmount > 0 && niftyPrice <= 0) ||
      (goldAmount > 0 && goldPrice <= 0) ||
      (midcapAmount > 0 && midcapPrice <= 0)
    ) {
      alert("Please enter NAV/Price for every asset where you entered amount.");
      return;
    }

    const newEntry = {
      id: editingId || Date.now(),
      month: form.month,
      date: form.date,

      niftyAmount,
      niftyPrice,
      niftyUnits,

      goldAmount,
      goldPrice,
      goldUnits,

      midcapAmount,
      midcapPrice,
      midcapUnits,

      marketNote: form.marketNote,
      actionTaken: form.actionTaken,
      remarks: form.remarks,
    };

    if (editingId) {
      setEntries(entries.map((e) => (e.id === editingId ? newEntry : e)));
    } else {
      setEntries([...entries, newEntry]);
    }

    resetForm();
  };

  const editEntry = (entry) => {
    setEditingId(entry.id);

    setForm({
      month: entry.month || "",
      date: entry.date || "",
      niftyAmount: entry.niftyAmount || "",
      niftyPrice: entry.niftyPrice || "",
      goldAmount: entry.goldAmount || "",
      goldPrice: entry.goldPrice || "",
      midcapAmount: entry.midcapAmount || "",
      midcapPrice: entry.midcapPrice || "",
      marketNote: entry.marketNote || "",
      actionTaken: entry.actionTaken || "",
      remarks: entry.remarks || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteEntry = (id) => {
    if (!window.confirm("Delete this entry?")) return;
    setEntries(entries.filter((e) => e.id !== id));
    if (editingId === id) resetForm();
  };

  const totalNiftyUnits = entries.reduce((s, e) => s + Number(e.niftyUnits || 0), 0);
  const totalGoldUnits = entries.reduce((s, e) => s + Number(e.goldUnits || 0), 0);
  const totalMidcapUnits = entries.reduce((s, e) => s + Number(e.midcapUnits || 0), 0);

  const totalNiftyInvested = entries.reduce((s, e) => s + Number(e.niftyAmount || 0), 0);
  const totalGoldInvested = entries.reduce((s, e) => s + Number(e.goldAmount || 0), 0);
  const totalMidcapInvested = entries.reduce((s, e) => s + Number(e.midcapAmount || 0), 0);

  const totalInvested = totalNiftyInvested + totalGoldInvested + totalMidcapInvested;

  const niftyValue = totalNiftyUnits * Number(prices.nifty || 0);
  const goldValue = totalGoldUnits * Number(prices.gold || 0);
  const midcapValue = totalMidcapUnits * Number(prices.midcap || 0);

  const currentValue = niftyValue + goldValue + midcapValue;
  const profitLoss = currentValue - totalInvested;

  const avgNifty = totalNiftyUnits ? totalNiftyInvested / totalNiftyUnits : 0;
  const avgGold = totalGoldUnits ? totalGoldInvested / totalGoldUnits : 0;
  const avgMidcap = totalMidcapUnits ? totalMidcapInvested / totalMidcapUnits : 0;

  const totalPortfolio = currentValue || 1;
  const niftyPercent = (niftyValue / totalPortfolio) * 100;
  const goldPercent = (goldValue / totalPortfolio) * 100;
  const midcapPercent = (midcapValue / totalPortfolio) * 100;

  const advice = (current, target) => {
    if (current > target + 5) return "Reduce";
    if (current < target - 5) return "Increase";
    return "Maintain";
  };

  const progress50L = (currentValue / 5000000) * 100;
  const progress1Cr = (currentValue / 10000000) * 100;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", maxWidth: "900px", margin: "auto" }}>
      <h1>Investment Tracker</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
        <Card title="Total Invested" value={`₹${totalInvested.toLocaleString()}`} />
        <Card title="Current Value" value={`₹${currentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`} />
        <Card title="Profit / Loss" value={`₹${profitLoss.toLocaleString(undefined, { maximumFractionDigits: 2 })}`} />
      </div>

      <h2>Update Current Market Price</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        <input name="nifty" value={prices.nifty} onChange={handlePriceChange} placeholder="Current Nifty NAV" />
        <input name="gold" value={prices.gold} onChange={handlePriceChange} placeholder="Current Gold ETF Price" />
        <input name="midcap" value={prices.midcap} onChange={handlePriceChange} placeholder="Current Midcap NAV" />
      </div>

      <h2>Goal Progress</h2>
      <Progress label="₹50L Goal" value={progress50L} />
      <Progress label="₹1Cr Goal" value={progress1Cr} />

      <h2>Asset Allocation</h2>
      <p>Nifty: {niftyPercent.toFixed(2)}% → {advice(niftyPercent, 60)}</p>
      <p>Gold: {goldPercent.toFixed(2)}% → {advice(goldPercent, 25)}</p>
      <p>Mid-cap: {midcapPercent.toFixed(2)}% → {advice(midcapPercent, 15)}</p>

      <h2>Holdings Summary</h2>
      <p>Nifty: {totalNiftyUnits.toFixed(4)} units | Avg ₹{avgNifty.toFixed(2)} | Value ₹{niftyValue.toFixed(2)}</p>
      <p>Gold: {totalGoldUnits.toFixed(4)} units | Avg ₹{avgGold.toFixed(2)} | Value ₹{goldValue.toFixed(2)}</p>
      <p>Mid-cap: {totalMidcapUnits.toFixed(4)} units | Avg ₹{avgMidcap.toFixed(2)} | Value ₹{midcapValue.toFixed(2)}</p>

      <h2>{editingId ? "Edit Entry" : "Add Monthly Entry"}</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
            placeholder={key}
            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          />
        ))}
      </div>

      <button onClick={addEntry} style={{ marginTop: "15px", padding: "12px 20px" }}>
        {editingId ? "Update Entry" : "Add Entry"}
      </button>

      {editingId && (
        <button onClick={resetForm} style={{ marginLeft: "10px", padding: "12px 20px" }}>
          Cancel Edit
        </button>
      )}

      <h2>Entries</h2>
      {entries.map((entry) => (
        <div key={entry.id} style={{ border: "1px solid #ddd", padding: "12px", marginBottom: "10px", borderRadius: "8px" }}>
          <strong>{entry.month}</strong> - {entry.date}
          <p>Nifty: ₹{entry.niftyAmount} ÷ ₹{entry.niftyPrice} = {Number(entry.niftyUnits || 0).toFixed(4)} units</p>
          <p>Gold: ₹{entry.goldAmount} ÷ ₹{entry.goldPrice} = {Number(entry.goldUnits || 0).toFixed(4)} units</p>
          <p>Mid-cap: ₹{entry.midcapAmount} ÷ ₹{entry.midcapPrice} = {Number(entry.midcapUnits || 0).toFixed(4)} units</p>
          <p>Total Invested: ₹{entry.niftyAmount + entry.goldAmount + entry.midcapAmount}</p>
          <p>Market Note: {entry.marketNote}</p>
          <p>Action Taken: {entry.actionTaken}</p>
          <p>Remarks: {entry.remarks}</p>

          <button onClick={() => editEntry(entry)} style={{ marginRight: "8px" }}>Edit Entry</button>
          <button onClick={() => deleteEntry(entry.id)}>Delete Entry</button>
        </div>
      ))}
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "12px" }}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function Progress({ label, value }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <p>{label}: {value.toFixed(2)}%</p>
      <div style={{ background: "#e5e7eb", height: "12px", borderRadius: "10px" }}>
        <div
          style={{
            width: `${Math.min(value, 100)}%`,
            background: "#16a34a",
            height: "12px",
            borderRadius: "10px",
          }}
        />
      </div>
    </div>
  );
}

export default App;