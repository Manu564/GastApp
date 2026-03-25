import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Trash2, 
  LogOut, 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  PieChart as PieChartIcon,
  LayoutDashboard,
  Calendar
} from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Expense, CATEGORIES, Category } from "../types";
import { cn } from "../lib/utils";

interface DashboardProps {
  onLogout: () => void;
}

const COLORS = ["#3b82f6", "#8b5cf6", "#d946ef", "#f43f5e", "#10b981", "#f59e0b"];

export default function Dashboard({ onLogout }: DashboardProps) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Otros");
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  
  // Income state
  const [income, setIncome] = useState<number>(0);
  const [incomeFrequency, setIncomeFrequency] = useState<"Diario" | "Semanal" | "Quincenal" | "Mensual">("Mensual");
  const [isEditingIncome, setIsEditingIncome] = useState(true); // Start true if we want them to set it up
  const [tempIncome, setTempIncome] = useState("");

  const totalExpenses = useMemo(() => 
    expenses.reduce((sum, exp) => sum + exp.amount, 0), 
  [expenses]);

  const balance = useMemo(() => income - totalExpenses, [income, totalExpenses]);
  const spentPercentage = useMemo(() => {
    if (income === 0) return 0;
    return Math.min((totalExpenses / income) * 100, 100);
  }, [income, totalExpenses]);

  const categoryData = useMemo(() => {
    const data = CATEGORIES.map(cat => {
      const total = expenses
        .filter(exp => exp.category === cat)
        .reduce((sum, exp) => sum + exp.amount, 0);
      return { name: cat, value: total };
    }).filter(item => item.value > 0);
    return data;
  }, [expenses]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      category,
      date,
    };

    setExpenses([newExpense, ...expenses]);
    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const handleSaveIncome = () => {
    const val = parseFloat(tempIncome) || 0;
    setIncome(val);
    setIsEditingIncome(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#7c3aed] to-[#3b82f6] rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter italic">
              Gast<span className="text-[#3b82f6]">APP</span>
            </span>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Cerrar Sesión</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form & Stats */}
        <div className="lg:col-span-4 space-y-8">
          {/* Income Config Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#121212] border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#3b82f6]/10 blur-3xl -mr-16 -mt-16 rounded-full" />
            
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">
                {income === 0 ? "Configura tu Ingreso" : "Configuración de Ingreso"}
              </p>
              {!isEditingIncome && (
                <button 
                  onClick={() => {
                    setTempIncome(income.toString());
                    setIsEditingIncome(true);
                  }}
                  className="text-[#3b82f6] text-xs font-bold hover:underline"
                >
                  Editar
                </button>
              )}
            </div>

            {isEditingIncome ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {(["Diario", "Semanal", "Quincenal", "Mensual"] as const).map((freq) => (
                    <button 
                      key={freq}
                      onClick={() => setIncomeFrequency(freq)}
                      className={cn(
                        "py-2 rounded-lg text-[10px] font-bold transition-all",
                        incomeFrequency === freq ? "bg-[#3b82f6] text-white" : "bg-white/5 text-gray-400"
                      )}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-[#3b82f6] transition-colors">$</span>
                  <input 
                    type="number"
                    value={tempIncome}
                    onChange={(e) => setTempIncome(e.target.value)}
                    placeholder="0.00"
                    autoFocus
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-3 focus:ring-2 focus:ring-[#3b82f6] outline-none transition-all text-lg font-bold"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={() => setIsEditingIncome(false)}
                    className="flex-1 py-3 rounded-xl text-xs font-bold bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveIncome}
                    className="flex-1 py-3 rounded-xl text-xs font-black bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    GUARDAR INGRESO
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-black text-white">
                    ${income.toLocaleString("es-ES")}
                  </h2>
                  <span className="text-xs text-gray-500 font-bold uppercase">{incomeFrequency}</span>
                </div>
                {income === 0 ? (
                  <p className="text-xs text-amber-400 font-medium animate-pulse">¡Configura tu ingreso para empezar a planificar!</p>
                ) : (
                  <p className="text-xs text-gray-500">Este es tu presupuesto base para planificar tus gastos.</p>
                )}
              </div>
            )}
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#121212] border border-white/5 rounded-2xl p-6 shadow-xl space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-[10px] uppercase tracking-wider font-bold mb-1">Gastado</p>
                <p className="text-xl font-bold text-white">${totalExpenses.toLocaleString("es-ES")}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider font-bold mb-1">Disponible</p>
                <p className={cn(
                  "text-xl font-bold",
                  balance >= 0 ? "text-emerald-400" : "text-rose-500"
                )}>
                  ${balance.toLocaleString("es-ES")}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span className="text-gray-500">Uso del presupuesto</span>
                <span className={cn(
                  spentPercentage > 90 ? "text-rose-500" : spentPercentage > 70 ? "text-amber-500" : "text-emerald-500"
                )}>
                  {spentPercentage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${spentPercentage}%` }}
                  className={cn(
                    "h-full transition-colors duration-500",
                    spentPercentage > 90 ? "bg-rose-500" : spentPercentage > 70 ? "bg-amber-500" : "bg-emerald-500"
                  )}
                />
              </div>
            </div>
          </motion.div>

          {/* Add Expense Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#121212] border border-white/5 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#3b82f6]" />
              Nuevo Gasto
            </h3>
            <form onSubmit={addExpense} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase font-bold">Descripción</label>
                <input 
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej: Supermercado"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#3b82f6] outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 uppercase font-bold">Monto</label>
                  <input 
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#3b82f6] outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 uppercase font-bold">Categoría</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#3b82f6] outline-none transition-all appearance-none"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase font-bold">Fecha</label>
                <input 
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#3b82f6] outline-none transition-all"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Registrar Gasto
              </button>
            </form>
          </motion.div>
        </div>

        {/* Right Column: List & Charts */}
        <div className="lg:col-span-8 space-y-8">
          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#121212] border border-white/5 rounded-2xl p-6 shadow-xl h-[300px]"
            >
              <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 flex items-center gap-2">
                <PieChartIcon className="w-4 h-4" /> Distribución
              </h3>
              <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "none", borderRadius: "8px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#121212] border border-white/5 rounded-2xl p-6 shadow-xl h-[300px]"
            >
              <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Historial
              </h3>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={expenses.slice(0, 7).reverse()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="date" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "none", borderRadius: "8px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Expense List */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#121212] border border-white/5 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-lg font-bold">Últimos Movimientos</h3>
              <Calendar className="w-5 h-5 text-gray-500" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-gray-400 uppercase bg-white/5">
                    <th className="px-6 py-4">Fecha</th>
                    <th className="px-6 py-4">Descripción</th>
                    <th className="px-6 py-4">Categoría</th>
                    <th className="px-6 py-4 text-right">Monto</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <AnimatePresence mode="popLayout">
                    {expenses.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                          No hay gastos registrados aún.
                        </td>
                      </tr>
                    ) : (
                      expenses.map((exp) => (
                        <motion.tr 
                          key={exp.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="hover:bg-white/5 transition-colors group"
                        >
                          <td className="px-6 py-4 text-sm text-gray-400">
                            {format(new Date(exp.date), "dd MMM", { locale: es })}
                          </td>
                          <td className="px-6 py-4 font-medium">{exp.description}</td>
                          <td className="px-6 py-4">
                            <span className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10">
                              {exp.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-bold text-white">
                            ${exp.amount.toLocaleString("es-ES")}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => deleteExpense(exp.id)}
                              className="p-2 text-gray-500 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
