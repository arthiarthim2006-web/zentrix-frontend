import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';
import { User, UserRole } from '../../types';
import { Users, Award, Shield, CheckCircle2, UserPlus, GitMerge, PhoneCall, DollarSign } from 'lucide-react';

export const TeamManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [activeTeamTab, setActiveTeamTab] = useState<'ALL' | 'TEAM_A' | 'TEAM_B'>('ALL');

  useEffect(() => {
    apiService.getUsers().then(setUsers).catch(console.error);
  }, []);

  const filteredUsers = users.filter(u => activeTeamTab === 'ALL' || u.team === activeTeamTab);

  const getRoleBadge = (role: UserRole) => {
    const map = {
      ADMIN: 'bg-[#C7FF3D]/10 border-[#C7FF3D]/40 text-[#C7FF3D]',
      TEAM_A: 'bg-[#38E8FF]/10 border-[#38E8FF]/40 text-[#38E8FF]',
      TEAM_B: 'bg-[#9B7CFF]/10 border-[#9B7CFF]/40 text-[#9B7CFF]',
    };
    return map[role] || 'bg-white/5 border-white/10 text-white';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1118]/80 backdrop-blur-xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Freelancer Team Rosters</h1>
          <p className="text-xs text-[#9BA7B7] font-mono mt-0.5">
            Manage Team A (Lead Gen) and Team B (Outreach) member workloads and commissions.
          </p>
        </div>

        <div className="flex gap-2 bg-[#111722] p-1 rounded-xl border border-white/10 text-xs font-mono">
          {(['ALL', 'TEAM_A', 'TEAM_B'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTeamTab(tab)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTeamTab === tab ? 'bg-[#C7FF3D] text-black font-bold' : 'text-[#9BA7B7] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map(u => (
          <div key={u.id} className="p-5 rounded-2xl bg-[#0D1118]/80 backdrop-blur-xl border border-white/10 space-y-4 hover:border-white/20 transition-all">
            
            <div className="flex items-center gap-3">
              <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/10" />
              <div className="flex-1 min-w-0">
                <div className="text-base font-bold text-white truncate">{u.name}</div>
                <div className="text-xs text-[#9BA7B7] font-mono truncate">{u.email}</div>
                <div className={`mt-1 inline-block text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${getRoleBadge(u.role)}`}>
                  {u.role}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#111722] grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <div className="text-[#64748B]">Performance Score</div>
                <div className="text-[#C7FF3D] font-bold text-sm">{u.performanceScore || 90}%</div>
              </div>
              <div>
                <div className="text-[#64748B]">Earned Commission</div>
                <div className="text-white font-bold text-sm">₹{(u.earnedCommission || 0).toLocaleString('en-IN')}</div>
              </div>
            </div>

            {u.role === 'TEAM_A' && (
              <div className="text-xs text-[#9BA7B7] font-mono flex justify-between">
                <span>Leads Submitted: <strong className="text-white">{u.leadsSubmitted || 0}</strong></span>
                <span>Rate: <strong className="text-[#C7FF3D]">₹100/lead</strong></span>
              </div>
            )}

            {u.role === 'TEAM_B' && (
              <div className="text-xs text-[#9BA7B7] font-mono flex justify-between">
                <span>Calls Completed: <strong className="text-white">{u.callsCompleted || 0}</strong></span>
                <span>Rate: <strong className="text-[#9B7CFF]">₹200/qual</strong></span>
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};
