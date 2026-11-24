import React, { useState } from 'react';

export default function ApiShowcase() {
  const [activeTab, setActiveTab] = useState('mcp');

  return (
    <div className="mt-12 rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-surface shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
      
      {/* Header Bar with Tab Buttons */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-dark-border bg-slate-50/75 dark:bg-dark-card/60 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
          <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400">api.jayshree.dev/v1</span>
        </div>

        {/* Interactive Tab Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('mcp')}
            className={`px-2.5 py-1 text-xs font-mono rounded-md font-medium border transition-colors ${
              activeTab === 'mcp'
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800/60'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent'
            }`}
          >
            POST /mcp/invoke
          </button>
          <button
            onClick={() => setActiveTab('hosting')}
            className={`px-2.5 py-1 text-xs font-mono rounded-md font-medium border transition-colors ${
              activeTab === 'hosting'
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800/60'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent'
            }`}
          >
            GET /cloud/instances
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-2.5 py-1 text-xs font-mono rounded-md font-medium border transition-colors ${
              activeTab === 'tickets'
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800/60'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent'
            }`}
          >
            POST /tickets/dispatch
          </button>
        </div>
      </div>

      {/* Code Content Area */}
      <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm bg-slate-950 text-slate-200 overflow-x-auto leading-relaxed">
        {activeTab === 'mcp' && (
          <div className="space-y-1">
            <div className="text-slate-500">// Model Context Protocol (MCP) Bridge Controller - Laravel 11</div>
            <div><span className="text-purple-400">namespace</span> App\Http\Controllers\Api\V1;</div>
            <div><span className="text-purple-400">class</span> <span className="text-yellow-400">McpProtocolController</span> <span className="text-purple-400">extends</span> <span className="text-yellow-300">ApiController</span> {'{'}</div>
            <div className="pl-4 text-slate-300">
              <span className="text-purple-400">public function</span> <span className="text-blue-400">handleToolCall</span>(<span className="text-yellow-300">ToolExecutionRequest</span> $request): <span className="text-yellow-300">JsonResponse</span> {'{'}
            </div>
            <div className="pl-8 text-slate-400">$context = $this-&gt;contextManager-&gt;resolveUserContext($request-&gt;user());</div>
            <div className="pl-8 text-emerald-400">$result = $this-&gt;aiEngine-&gt;dispatchTool($request-&gt;tool_name, $request-&gt;payload);</div>
            <div className="pl-8 text-purple-400">return response()-&gt;json([</div>
            <div className="pl-12 text-amber-300">'status' =&gt; <span className="text-emerald-400">'success'</span>,</div>
            <div className="pl-12 text-amber-300">'execution_ms' =&gt; <span className="text-sky-300">42</span>,</div>
            <div className="pl-12 text-amber-300">'mcp_payload' =&gt; <span className="text-emerald-400">$result</span></div>
            <div className="pl-8 text-purple-400">], 200);</div>
            <div className="pl-4">{'}'}</div>
            <div>{'}'}</div>
          </div>
        )}

        {activeTab === 'hosting' && (
          <div className="space-y-1">
            <div className="text-slate-500">// Cloud Server &amp; WordPress Instance Management - ServerAvatar SaaS</div>
            <div className="text-slate-300">
              <span className="text-purple-400">public function</span> <span className="text-blue-400">syncServerMetrics</span>(<span className="text-yellow-300">Server</span> $server) {'{'}
            </div>
            <div className="pl-4 text-slate-400">$stats = $this-&gt;cloudClient-&gt;fetchUbuntuStats($server-&gt;ip_address);</div>
            <div className="pl-4 text-slate-400">$server-&gt;updateMetrics($stats['ram_usage'], $stats['disk_io'], $stats['backups_active']);</div>
            <div className="pl-4 text-purple-400">return response()-&gt;json(['server_id' =&gt; $server-&gt;uuid, 'status' =&gt; 'healthy']);</div>
            <div>{'}'}</div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="space-y-1">
            <div className="text-slate-500">// Automated Customer Support Ticket Dispatcher</div>
            <div className="text-slate-300">
              <span className="text-purple-400">public function</span> <span className="text-blue-400">dispatch</span>(<span className="text-yellow-300">TicketStoreRequest</span> $req) {'{'}
            </div>
            <div className="pl-4 text-slate-400">$ticket = Ticket::create($req-&gt;validated());</div>
            <div className="pl-4 text-slate-400">event(new TicketCreatedEvent($ticket));</div>
            <div className="pl-4 text-purple-400">return response()-&gt;json(['ticket_no' =&gt; $ticket-&gt;reference_code, 'assigned_queue' =&gt; 'tier-1'], 201);</div>
            <div>{'}'}</div>
          </div>
        )}
      </div>

      <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          REST API Runtime: PHP 8.2+ / Laravel 11 / MySQL 8.0
        </span>
        <span className="text-slate-500">200 OK • Response Time: ~45ms</span>
      </div>
    </div>
  );
}
