import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
  PieChart, Pie, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts';
import { ActivityCalendar } from 'react-activity-calendar';
import {
  getSyncPerRegion,
  getCumulativeXpData,
  getDifficultyBreakdown,
  getRadarData,
  getHeatmapData,
  getCultistProgress
} from '../utils/stats';
import { DIFFICULTY_TIERS } from '../utils/constants';

const COLORS = {
  navy: '#1A233A',
  parchment: '#EAE0C8',
  gold: '#D4AF37',
  red: '#8B0000',
  navyLighter: '#2A3655',
  parchmentDark: '#C1B291',
};

const DIFFICULTY_COLORS = {
  [DIFFICULTY_TIERS.NOVICE]: COLORS.parchment,
  [DIFFICULTY_TIERS.MERCENARY]: COLORS.gold,
  [DIFFICULTY_TIERS.MASTER_ASSASSIN]: COLORS.red,
  [DIFFICULTY_TIERS.LEGENDARY]: '#FF4500' // Brighter orange-red
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-navy-900 border border-gold p-3 rounded shadow-lg text-parchment text-sm">
        <p className="font-bold text-gold-light mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={`item-${index}`} style={{ color: entry.color || COLORS.gold }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Stats = ({ data }) => {
  const syncData = getSyncPerRegion(data.regions);
  const xpData = getCumulativeXpData(data.problems);
  const diffData = getDifficultyBreakdown(data.problems);
  const radarData = getRadarData(data.problems, data.regions);
  const heatmapData = getHeatmapData(data.problems);
  const cultistProg = getCultistProgress(data.problems);

  return (
    <div className="p-6 h-full flex flex-col overflow-y-auto bg-navy-900 text-parchment">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-gold mb-2">Analytics Hub</h2>
        <p className="text-parchment-dark">Assess your synchronization across the Greek world.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 pb-12">
        
        {/* 1. Sync bar per region */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col xl:col-span-1">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Regional Sync</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={syncData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: COLORS.parchment, fontSize: 12 }} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="syncPercent" name="Sync %" fill={COLORS.gold} radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. XP over time */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col xl:col-span-2">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Experience Timeline</h3>
          <div className="flex-1 min-h-[250px]">
            {xpData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={xpData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.navyLighter} vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: COLORS.parchmentDark, fontSize: 12 }} stroke={COLORS.navyLighter} />
                  <YAxis tick={{ fill: COLORS.parchmentDark, fontSize: 12 }} stroke={COLORS.navyLighter} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="xp" name="Cumulative XP" stroke={COLORS.red} strokeWidth={3} dot={{ r: 4, fill: COLORS.navy, stroke: COLORS.red, strokeWidth: 2 }} activeDot={{ r: 6, fill: COLORS.gold, stroke: COLORS.gold }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-parchment-dark italic">No XP gathered yet.</div>
            )}
          </div>
        </div>

        {/* 3. Campaign Log Heatmap */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col lg:col-span-2 xl:col-span-3">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Campaign Log</h3>
          <div className="flex items-center justify-center py-4 overflow-x-auto">
            <ActivityCalendar 
              data={heatmapData} 
              theme={{
                light: ['#1A233A', '#3C3B24', '#665715', '#A38515', '#D4AF37'],
                dark: ['#1A233A', '#3C3B24', '#665715', '#A38515', '#D4AF37'],
              }}
              colorScheme="dark"
              labels={{
                legend: {
                  less: 'Less',
                  more: 'More',
                },
                totalCount: '{{count}} problem(s) solved in the past year'
              }}
            />
          </div>
        </div>

        {/* 4. Difficulty breakdown */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Difficulty Breakdown</h3>
          <div className="flex-1 min-h-[250px] relative">
            {diffData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diffData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {diffData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={DIFFICULTY_COLORS[entry.name] || COLORS.gold} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: COLORS.parchment }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-parchment-dark italic">No data available.</div>
            )}
          </div>
        </div>

        {/* 5. Cultist Board progress */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Cultist Hunts</h3>
          <div className="flex-1 flex flex-col justify-center gap-6 px-4 py-8">
            <div className="text-center">
              <span className="text-5xl font-serif text-white">{cultistProg.cracked}</span>
              <span className="text-2xl text-parchment-dark"> / {cultistProg.total}</span>
              <p className="text-sm uppercase tracking-widest text-gold-dark mt-2 font-bold">Cultists Defeated</p>
            </div>
            
            <div className="w-full h-4 bg-navy-900 rounded-full overflow-hidden border border-navy-600">
              <div 
                className="h-full bg-spartan-red transition-all duration-1000"
                style={{ width: `${cultistProg.percent}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs uppercase tracking-widest text-parchment-dark">
              <span>{cultistProg.percent}% Cracked</span>
              <span>{cultistProg.remaining} Remaining</span>
            </div>
          </div>
        </div>

        {/* 6. Region radar chart */}
        <div className="bg-navy-800 p-5 rounded-lg border border-navy-700 shadow-md flex flex-col">
          <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Regional Mastery</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke={COLORS.navyLighter} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: COLORS.parchment, fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} axisLine={false} />
                <Radar name="Solved Targets" dataKey="Solved" stroke={COLORS.gold} fill={COLORS.gold} fillOpacity={0.5} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Stats;
