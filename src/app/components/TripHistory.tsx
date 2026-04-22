import { useState } from 'react';
import {
  ArrowLeft, ChevronLeft, ChevronRight, Truck, Package,
  Clock, MapPin, CheckCircle2, XCircle, Navigation,
  Calendar, ChevronRight as ChevronRightIcon, Building2,
  Flag, Circle
} from 'lucide-react';
import { useTheme } from '../App';

/* ══════════════════════════════════════════════
   MOCK DATA
══════════════════════════════════════════════ */
type StopHistory = {
  id: number;
  type: 'DEPOT_START' | 'DELIVERY' | 'DEPOT_END';
  name: string;
  address: string;
  arrivalTime: string;
  departureTime: string;
  orders: number;
  delivered: number;
  failed: number;
};

type Trip = {
  id: string;
  date: string;
  route: string;
  routeNum: string;
  status: 'completed' | 'partial' | 'in-progress';
  area: string;
  stops: number;
  delivered: number;
  failed: number;
  distance: string;
  duration: string;
  packages: number;
  startTime: string;
  endTime: string;
  stopHistory: StopHistory[];
};

const TRIPS: Trip[] = [
  {
    id:'T001', date:'2026-04-17', route:'#R930985', routeNum:'930985',
    status:'in-progress', area:'Marina Bay → Raffles City', stops:8,
    delivered:3, failed:0, distance:'28.4 km', duration:'2h 15m',
    packages:31, startTime:'08:00', endTime:'—',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Tanjong Pagar Depot, Singapore', arrivalTime:'08:00', departureTime:'08:10', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Marina Bay Sands', address:'10 Bayfront Ave, Singapore 018956', arrivalTime:'08:28', departureTime:'08:45', orders:4, delivered:4, failed:0 },
      { id:3, type:'DELIVERY', name:'One Raffles Place', address:'1 Raffles Pl, Singapore 048616', arrivalTime:'09:02', departureTime:'09:20', orders:5, delivered:5, failed:0 },
      { id:4, type:'DELIVERY', name:'The Shoppes at MBS', address:'2 Bayfront Ave, Singapore 018972', arrivalTime:'09:38', departureTime:'09:55', orders:3, delivered:3, failed:0 },
      { id:5, type:'DELIVERY', name:'Suntec City Mall', address:'3 Temasek Blvd, Singapore 038983', arrivalTime:'10:15', departureTime:'—', orders:6, delivered:0, failed:0 },
      { id:6, type:'DELIVERY', name:'Raffles City Complex', address:'252 North Bridge Rd, Singapore 179103', arrivalTime:'—', departureTime:'—', orders:5, delivered:0, failed:0 },
      { id:7, type:'DELIVERY', name:'Bugis Junction', address:'200 Victoria St, Singapore 188021', arrivalTime:'—', departureTime:'—', orders:4, delivered:0, failed:0 },
      { id:8, type:'DEPOT_END', name:'End Depot', address:'Tanjong Pagar Depot, Singapore', arrivalTime:'—', departureTime:'—', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T002', date:'2026-04-15', route:'#R930201', routeNum:'930201',
    status:'partial', area:'Jurong East → Tampines', stops:6,
    delivered:14, failed:4, distance:'22.1 km', duration:'4h 12m',
    packages:18, startTime:'07:45', endTime:'11:57',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Jurong East Depot, Singapore', arrivalTime:'07:45', departureTime:'07:55', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Westgate Mall', address:'3 Gateway Dr, Singapore 608532', arrivalTime:'08:12', departureTime:'08:35', orders:4, delivered:3, failed:1 },
      { id:3, type:'DELIVERY', name:'JEM Shopping Mall', address:'50 Jurong Gateway Rd, Singapore 608549', arrivalTime:'08:50', departureTime:'09:10', orders:3, delivered:3, failed:0 },
      { id:4, type:'DELIVERY', name:'IMM Building', address:'2 Jurong East St 21, Singapore 609601', arrivalTime:'09:28', departureTime:'09:52', orders:5, delivered:4, failed:1 },
      { id:5, type:'DELIVERY', name:'Tampines Mall', address:'4 Tampines Central 5, Singapore 529510', arrivalTime:'10:30', departureTime:'11:00', orders:4, delivered:3, failed:1 },
      { id:6, type:'DELIVERY', name:'Tampines 1', address:'10 Tampines Central 1, Singapore 529536', arrivalTime:'11:15', departureTime:'11:38', orders:2, delivered:1, failed:1 },
      { id:7, type:'DEPOT_END', name:'End Depot', address:'Jurong East Depot, Singapore', arrivalTime:'11:57', departureTime:'11:57', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T003', date:'2026-04-14', route:'#R930118', routeNum:'930118',
    status:'completed', area:'Woodlands → Sengkang', stops:7,
    delivered:27, failed:0, distance:'31.6 km', duration:'5h 03m',
    packages:27, startTime:'07:30', endTime:'12:33',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Woodlands Depot, Singapore', arrivalTime:'07:30', departureTime:'07:42', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Causeway Point', address:'1 Woodlands Square, Singapore 738099', arrivalTime:'08:05', departureTime:'08:30', orders:5, delivered:5, failed:0 },
      { id:3, type:'DELIVERY', name:'Woodlands Civic Centre', address:'900 South Woodlands Dr, Singapore 730900', arrivalTime:'08:50', departureTime:'09:15', orders:4, delivered:4, failed:0 },
      { id:4, type:'DELIVERY', name:'Sembawang Shopping Ctr', address:'604 Sembawang Rd, Singapore 758459', arrivalTime:'09:38', departureTime:'10:05', orders:6, delivered:6, failed:0 },
      { id:5, type:'DELIVERY', name:'Compass One', address:'1 Sengkang Square, Singapore 545078', arrivalTime:'10:40', departureTime:'11:10', orders:5, delivered:5, failed:0 },
      { id:6, type:'DELIVERY', name:'Rivervale Mall', address:'11 Rivervale Crescent, Singapore 545082', arrivalTime:'11:30', departureTime:'11:55', orders:4, delivered:4, failed:0 },
      { id:7, type:'DELIVERY', name:'Sengkang Grand Mall', address:'70 Compassvale Bow, Singapore 544692', arrivalTime:'12:10', departureTime:'12:28', orders:3, delivered:3, failed:0 },
      { id:8, type:'DEPOT_END', name:'End Depot', address:'Woodlands Depot, Singapore', arrivalTime:'12:33', departureTime:'12:33', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T004', date:'2026-04-12', route:'#R929874', routeNum:'929874',
    status:'partial', area:'Bishan → Bedok', stops:5,
    delivered:11, failed:3, distance:'18.9 km', duration:'3h 47m',
    packages:14, startTime:'08:15', endTime:'12:02',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Bishan Depot, Singapore', arrivalTime:'08:15', departureTime:'08:25', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Junction 8', address:'9 Bishan Pl, Singapore 579837', arrivalTime:'08:42', departureTime:'09:10', orders:4, delivered:3, failed:1 },
      { id:3, type:'DELIVERY', name:'AMK Hub', address:'53 Ang Mo Kio Ave 3, Singapore 569933', arrivalTime:'09:28', departureTime:'09:55', orders:3, delivered:3, failed:0 },
      { id:4, type:'DELIVERY', name:'Paya Lebar Quarter', address:'10 Paya Lebar Rd, Singapore 409057', arrivalTime:'10:25', departureTime:'10:55', orders:5, delivered:4, failed:1 },
      { id:5, type:'DELIVERY', name:'Bedok Mall', address:'311 New Upper Changi Rd, Singapore 467360', arrivalTime:'11:20', departureTime:'11:48', orders:2, delivered:1, failed:1 },
      { id:6, type:'DEPOT_END', name:'End Depot', address:'Bishan Depot, Singapore', arrivalTime:'12:02', departureTime:'12:02', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T005', date:'2026-04-10', route:'#R929761', routeNum:'929761',
    status:'completed', area:'Toa Payoh → Changi', stops:9,
    delivered:42, failed:0, distance:'34.2 km', duration:'6h 10m',
    packages:42, startTime:'07:00', endTime:'13:10',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Toa Payoh Depot, Singapore', arrivalTime:'07:00', departureTime:'07:12', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'HDB Hub', address:'480 Lor 6 Toa Payoh, Singapore 310480', arrivalTime:'07:30', departureTime:'07:52', orders:5, delivered:5, failed:0 },
      { id:3, type:'DELIVERY', name:'Toa Payoh Mall', address:'177 Toa Payoh Central, Singapore 310177', arrivalTime:'08:05', departureTime:'08:28', orders:4, delivered:4, failed:0 },
      { id:4, type:'DELIVERY', name:'Paya Lebar Square', address:'60 Paya Lebar Rd, Singapore 409051', arrivalTime:'09:00', departureTime:'09:30', orders:6, delivered:6, failed:0 },
      { id:5, type:'DELIVERY', name:'Parkway Parade', address:'80 Marine Parade Rd, Singapore 449269', arrivalTime:'10:00', departureTime:'10:30', orders:5, delivered:5, failed:0 },
      { id:6, type:'DELIVERY', name:'Eastpoint Mall', address:'3 Simei St 6, Singapore 528833', arrivalTime:'10:55', departureTime:'11:20', orders:6, delivered:6, failed:0 },
      { id:7, type:'DELIVERY', name:'Tampines Hub', address:'1 Tampines Walk, Singapore 528523', arrivalTime:'11:40', departureTime:'12:05', orders:5, delivered:5, failed:0 },
      { id:8, type:'DELIVERY', name:'Changi City Point', address:'5 Changi Business Park Central 1, Singapore 486038', arrivalTime:'12:25', departureTime:'12:52', orders:6, delivered:6, failed:0 },
      { id:9, type:'DEPOT_END', name:'End Depot', address:'Changi Depot, Singapore', arrivalTime:'13:10', departureTime:'13:10', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T006', date:'2026-04-08', route:'#R929540', routeNum:'929540',
    status:'partial', area:'Clementi → Punggol', stops:6,
    delivered:17, failed:5, distance:'25.7 km', duration:'4h 55m',
    packages:22, startTime:'08:00', endTime:'12:55',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Clementi Depot, Singapore', arrivalTime:'08:00', departureTime:'08:10', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Clementi Mall', address:'3155 Commonwealth Ave W, Singapore 129588', arrivalTime:'08:28', departureTime:'08:55', orders:4, delivered:3, failed:1 },
      { id:3, type:'DELIVERY', name:'West Coast Plaza', address:'154 West Coast Rd, Singapore 127371', arrivalTime:'09:10', departureTime:'09:38', orders:4, delivered:3, failed:1 },
      { id:4, type:'DELIVERY', name:'Waterway Point', address:'83 Punggol Central, Singapore 828761', arrivalTime:'10:25', departureTime:'10:58', orders:5, delivered:5, failed:0 },
      { id:5, type:'DELIVERY', name:'Punggol Plaza', address:'168 Punggol Field, Singapore 828814', arrivalTime:'11:15', departureTime:'11:50', orders:6, delivered:4, failed:2 },
      { id:6, type:'DELIVERY', name:'Northshore Plaza', address:'1 Northshore Dr, Singapore 828670', arrivalTime:'12:05', departureTime:'12:38', orders:3, delivered:2, failed:1 },
      { id:7, type:'DEPOT_END', name:'End Depot', address:'Punggol Depot, Singapore', arrivalTime:'12:55', departureTime:'12:55', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T007', date:'2026-04-07', route:'#R929312', routeNum:'929312',
    status:'completed', area:'Queenstown → Pasir Ris', stops:7,
    delivered:33, failed:0, distance:'29.3 km', duration:'5h 22m',
    packages:33, startTime:'07:30', endTime:'12:52',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Queenstown Depot, Singapore', arrivalTime:'07:30', departureTime:'07:40', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'Queensway Shopping Ctr', address:'1 Queensway, Singapore 149053', arrivalTime:'07:58', departureTime:'08:22', orders:5, delivered:5, failed:0 },
      { id:3, type:'DELIVERY', name:'Anchorpoint Shopping Ctr', address:'370 Alexandra Rd, Singapore 159953', arrivalTime:'08:38', departureTime:'09:00', orders:4, delivered:4, failed:0 },
      { id:4, type:'DELIVERY', name:'Tiong Bahru Plaza', address:'302 Tiong Bahru Rd, Singapore 168732', arrivalTime:'09:20', departureTime:'09:48', orders:5, delivered:5, failed:0 },
      { id:5, type:'DELIVERY', name:'Elias Mall', address:'820 Pasir Ris Dr 5, Singapore 510820', arrivalTime:'10:50', departureTime:'11:18', orders:6, delivered:6, failed:0 },
      { id:6, type:'DELIVERY', name:'White Sands', address:'1 Pasir Ris Central St 3, Singapore 518457', arrivalTime:'11:35', departureTime:'12:05', orders:7, delivered:7, failed:0 },
      { id:7, type:'DELIVERY', name:'Downtown East', address:'1 Pasir Ris Close, Singapore 519599', arrivalTime:'12:22', departureTime:'12:45', orders:6, delivered:6, failed:0 },
      { id:8, type:'DEPOT_END', name:'End Depot', address:'Pasir Ris Depot, Singapore', arrivalTime:'12:52', departureTime:'12:52', orders:0, delivered:0, failed:0 },
    ],
  },
  {
    id:'T008', date:'2026-04-05', route:'#R929100', routeNum:'929100',
    status:'completed', area:'Ang Mo Kio → Geylang', stops:5,
    delivered:19, failed:0, distance:'16.4 km', duration:'3h 08m',
    packages:19, startTime:'09:00', endTime:'12:08',
    stopHistory:[
      { id:1, type:'DEPOT_START', name:'Start Depot', address:'Ang Mo Kio Depot, Singapore', arrivalTime:'09:00', departureTime:'09:10', orders:0, delivered:0, failed:0 },
      { id:2, type:'DELIVERY', name:'AMK Hub', address:'53 Ang Mo Kio Ave 3, Singapore 569933', arrivalTime:'09:25', departureTime:'09:50', orders:5, delivered:5, failed:0 },
      { id:3, type:'DELIVERY', name:'Djitsun Mall', address:'26 Ang Mo Kio Central 3, Singapore 569666', arrivalTime:'10:05', departureTime:'10:28', orders:4, delivered:4, failed:0 },
      { id:4, type:'DELIVERY', name:'Paya Lebar Square', address:'60 Paya Lebar Rd, Singapore 409051', arrivalTime:'10:52', departureTime:'11:18', orders:5, delivered:5, failed:0 },
      { id:5, type:'DELIVERY', name:'Geylang Serai Market', address:'1 Geylang Serai, Singapore 402001', arrivalTime:'11:35', departureTime:'11:55', orders:5, delivered:5, failed:0 },
      { id:6, type:'DEPOT_END', name:'End Depot', address:'Geylang Depot, Singapore', arrivalTime:'12:08', departureTime:'12:08', orders:0, delivered:0, failed:0 },
    ],
  },
];

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_LABELS = ['S','M','T','W','T','F','S'];

function parseDate(str: string) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

const tripDays = new Set(TRIPS.map(t => t.date));

/* ══════════════════════════════════════════════
   STOP DETAIL BADGE
══════════════════════════════════════════════ */
const StopStatusIcon = ({ type, delivered, failed, orders }: any) => {
  const { c } = useTheme();
  if (type === 'DEPOT_START' || type === 'DEPOT_END') {
    return (
      <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2"
        style={{ background: c.surface2, borderColor: c.accent, color: c.accent }}>
        {type === 'DEPOT_START'
          ? <Building2 size={15} strokeWidth={2.5}/>
          : <Flag size={15} strokeWidth={2.5}/>}
      </div>
    );
  }
  const allDone = delivered === orders && orders > 0;
  const anyFailed = failed > 0;
  const isUpcoming = delivered === 0 && failed === 0;
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2"
      style={{
        background: isUpcoming ? c.surface2 : allDone ? c.greenBg : anyFailed ? c.redBg : c.amberBg,
        borderColor: isUpcoming ? c.border2 : allDone ? c.green : anyFailed ? c.red : c.amber,
      }}>
      {isUpcoming
        ? <Circle size={13} strokeWidth={2} style={{ color: c.faint }}/>
        : allDone
          ? <CheckCircle2 size={15} strokeWidth={2.5} style={{ color: c.green }}/>
          : <XCircle size={15} strokeWidth={2.5} style={{ color: c.red }}/>}
    </div>
  );
};

/* ══════════════════════════════════════════════
   STOPS HISTORY DETAIL SCREEN
══════════════════════════════════════════════ */
const StopHistoryDetail = ({ trip, onBack }: { trip: Trip; onBack: () => void }) => {
  const { c } = useTheme();
  const successRate = trip.packages > 0 ? Math.round((trip.delivered / trip.packages) * 100) : 0;
  const isInProgress = trip.status === 'in-progress';
  const statusColor = isInProgress ? c.accent : trip.status === 'completed' ? c.green : c.amber;
  const statusLabel = isInProgress ? 'IN PROGRESS' : trip.status === 'completed' ? 'COMPLETED' : 'PARTIAL';
  const deliveryStops = trip.stopHistory.filter(s => s.type === 'DELIVERY');

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: c.page }}>

      {/* ── Header ── */}
      <div className="px-4 pt-11 pb-4 flex items-center gap-3 border-b flex-shrink-0"
        style={{ background: c.surface, borderColor: c.border }}>
        <button onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0 active:scale-90 transition-transform"
          style={{ background: c.surface2, color: c.text }}>
          <ArrowLeft size={18} strokeWidth={2.5}/>
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-[16px] font-extrabold truncate" style={{ color: c.text }}>Route {trip.route}</h2>
          <p className="text-[10.5px] font-semibold" style={{ color: c.faint }}>
            {parseDate(trip.date).toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
          </p>
        </div>
        <span className="text-[9.5px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wide flex-shrink-0"
          style={{ background: isInProgress ? c.accentBg : trip.status === 'completed' ? c.greenBg : c.amberBg, color: statusColor }}>
          {statusLabel}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden">

        {/* ── Route Summary Card ── */}
        <div className="mx-4 mt-4 rounded-[20px] border overflow-hidden"
          style={{ background: c.surface, borderColor: c.border }}>
          <div className="h-[3px]"
            style={{ background: isInProgress
              ? `linear-gradient(90deg,${c.accent},${c.green})`
              : trip.status === 'completed'
                ? `linear-gradient(90deg,${c.green},${c.green}88)`
                : `linear-gradient(90deg,${c.green}88,${c.amber})` }}/>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={11} strokeWidth={2.5} style={{ color: c.faint, flexShrink: 0 }}/>
              <p className="text-[11px] font-semibold truncate" style={{ color: c.muted }}>{trip.area}</p>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label:'Stops',    value: trip.stops,       icon: <MapPin size={12}/> },
                { label:'Distance', value: trip.distance,    icon: <Navigation size={12}/> },
                { label:'Duration', value: trip.duration,    icon: <Clock size={12}/> },
                { label:'Packages', value: trip.packages,    icon: <Package size={12}/> },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center gap-1 rounded-[10px] py-2"
                  style={{ background: c.surface2 }}>
                  <span style={{ color: c.faint }}>{s.icon}</span>
                  <span className="text-[12px] font-extrabold" style={{ color: c.text }}>{s.value}</span>
                  <span className="text-[8.5px] font-bold uppercase tracking-wide" style={{ color: c.faint }}>{s.label}</span>
                </div>
              ))}
            </div>
            {/* Success bar */}
            {!isInProgress && (
              <>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={11} strokeWidth={2.5} style={{ color: c.green }}/>
                      <span className="text-[10.5px] font-bold" style={{ color: c.green }}>{trip.delivered} delivered</span>
                    </div>
                    {trip.failed > 0 && (
                      <div className="flex items-center gap-1">
                        <XCircle size={11} strokeWidth={2.5} style={{ color: c.red }}/>
                        <span className="text-[10.5px] font-bold" style={{ color: c.red }}>{trip.failed} failed</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-extrabold"
                    style={{ color: successRate === 100 ? c.green : c.amber }}>{successRate}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: c.surface2 }}>
                  <div className="h-full rounded-full"
                    style={{
                      width: `${successRate}%`,
                      background: successRate === 100
                        ? `linear-gradient(90deg,${c.green},${c.green}aa)`
                        : `linear-gradient(90deg,${c.green}aa,${c.amber})`,
                      transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                    }}/>
                </div>
              </>
            )}
            {/* Time row */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-1 px-2 py-1 rounded-[8px]" style={{ background: c.surface2 }}>
                <Clock size={9} strokeWidth={2.5} style={{ color: c.faint }}/>
                <span className="text-[10px] font-bold" style={{ color: c.muted }}>Start {trip.startTime}</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded-[8px]" style={{ background: c.surface2 }}>
                <Flag size={9} strokeWidth={2.5} style={{ color: c.faint }}/>
                <span className="text-[10px] font-bold" style={{ color: c.muted }}>End {trip.endTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stop Timeline ── */}
        <div className="px-4 mt-5 mb-6">
          <p className="text-[12px] font-extrabold uppercase tracking-widest mb-4" style={{ color: c.faint }}>
            Stop Timeline · {trip.stopHistory.length} stops
          </p>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[17px] top-5 bottom-5 w-[2px]"
              style={{ background: `linear-gradient(to bottom, ${c.accent}55, ${c.border2})` }}/>

            <div className="flex flex-col gap-0">
              {trip.stopHistory.map((stop, idx) => {
                const isDepot = stop.type === 'DEPOT_START' || stop.type === 'DEPOT_END';
                const isUpcoming = !isDepot && stop.arrivalTime === '—';
                const allDone = !isDepot && stop.delivered === stop.orders && stop.orders > 0;
                const anyFailed = !isDepot && stop.failed > 0;

                return (
                  <div key={stop.id} className="flex gap-3 relative">
                    {/* Icon on timeline */}
                    <div className="flex flex-col items-center flex-shrink-0 z-10">
                      <StopStatusIcon
                        type={stop.type}
                        delivered={stop.delivered}
                        failed={stop.failed}
                        orders={stop.orders}
                      />
                      {idx < trip.stopHistory.length - 1 && <div className="w-px flex-1 min-h-[20px]"/>}
                    </div>

                    {/* Content card */}
                    <div className="flex-1 min-w-0 pb-3">
                      <div className="rounded-[14px] border overflow-hidden"
                        style={{
                          background: isDepot ? c.surface2 : c.surface,
                          borderColor: isUpcoming ? c.border : isDepot ? c.border2
                            : allDone ? `${c.green}33` : anyFailed ? `${c.red}33` : c.border,
                        }}>

                        <div className="px-3 py-2.5">
                          {/* Stop header */}
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 mb-0.5">
                                {!isDepot && (
                                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full flex-shrink-0"
                                    style={{ background: c.surface2, color: c.faint }}>
                                    #{idx}
                                  </span>
                                )}
                                <p className="text-[12px] font-extrabold truncate" style={{ color: c.text }}>
                                  {stop.name}
                                </p>
                              </div>
                              <p className="text-[10px] font-medium" style={{ color: c.faint }}>
                                {stop.address}
                              </p>
                            </div>
                            {!isDepot && (
                              <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5"
                                style={{
                                  background: isUpcoming ? c.surface2 : allDone ? c.greenBg : c.redBg,
                                  color: isUpcoming ? c.faint : allDone ? c.green : c.red,
                                }}>
                                {isUpcoming ? 'UPCOMING' : allDone ? 'DONE' : 'PARTIAL'}
                              </span>
                            )}
                          </div>

                          {/* Time row */}
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1">
                              <Clock size={9} strokeWidth={2.5} style={{ color: c.faint }}/>
                              <span className="text-[10px] font-semibold" style={{ color: c.muted }}>
                                {stop.arrivalTime === '—' ? '—' : `${stop.arrivalTime}`}
                              </span>
                            </div>
                            {stop.arrivalTime !== '—' && stop.departureTime !== '—' && (
                              <>
                                <ChevronRightIcon size={9} strokeWidth={2.5} style={{ color: c.faint }}/>
                                <span className="text-[10px] font-semibold" style={{ color: c.muted }}>
                                  {stop.departureTime}
                                </span>
                              </>
                            )}
                            {/* Orders summary */}
                            {!isDepot && stop.orders > 0 && (
                              <div className="ml-auto flex items-center gap-2">
                                {stop.delivered > 0 && (
                                  <div className="flex items-center gap-0.5">
                                    <CheckCircle2 size={9} strokeWidth={2.5} style={{ color: c.green }}/>
                                    <span className="text-[9.5px] font-bold" style={{ color: c.green }}>{stop.delivered}</span>
                                  </div>
                                )}
                                {stop.failed > 0 && (
                                  <div className="flex items-center gap-0.5">
                                    <XCircle size={9} strokeWidth={2.5} style={{ color: c.red }}/>
                                    <span className="text-[9.5px] font-bold" style={{ color: c.red }}>{stop.failed}</span>
                                  </div>
                                )}
                                {isUpcoming && (
                                  <div className="flex items-center gap-0.5">
                                    <Package size={9} strokeWidth={2.5} style={{ color: c.faint }}/>
                                    <span className="text-[9.5px] font-bold" style={{ color: c.faint }}>{stop.orders} pkgs</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   MAIN TRIP HISTORY SCREEN
══════════════════════════════════════════════ */
export const TripHistory = ({ onBack }: { onBack: () => void }) => {
  const { c } = useTheme();

  const [viewYear,    setViewYear]    = useState(2026);
  const [viewMonth,   setViewMonth]   = useState(3); // 0-indexed → April
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  /* ── If a trip is selected, show detail view ── */
  if (selectedTrip) {
    return <StopHistoryDetail trip={selectedTrip} onBack={() => setSelectedTrip(null)}/>;
  }

  /* ── Calendar helpers ── */
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
    setSelectedDay(null);
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const dayKey = (d: number) => `${viewYear}-${pad(viewMonth + 1)}-${pad(d)}`;
  const isToday = (d: number) => dayKey(d) === '2026-04-17';
  const hasTripOnDay = (d: number) => tripDays.has(dayKey(d));

  /* ── Filtered trips ── */
  const visibleTrips = selectedDay
    ? TRIPS.filter(t => t.date === selectedDay)
    : TRIPS.filter(t => {
        const dt = parseDate(t.date);
        return dt.getFullYear() === viewYear && dt.getMonth() === viewMonth;
      });

  /* ── Month stats ── */
  const monthTrips    = TRIPS.filter(t => { const dt = parseDate(t.date); return dt.getFullYear() === viewYear && dt.getMonth() === viewMonth; });
  const monthDistance = monthTrips.reduce((a, t) => a + parseFloat(t.distance), 0).toFixed(1);
  const monthPkg      = monthTrips.reduce((a, t) => a + t.packages, 0);
  const monthDel      = monthTrips.reduce((a, t) => a + t.delivered, 0);

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: c.page }}>

      <style>{`
        @keyframes th-bar { from { width:0 } to { width:var(--w) } }
        .th-bar-fill { animation: th-bar 0.7s cubic-bezier(0.4,0,0.2,1) forwards; }
      `}</style>

      {/* ── Header ── */}
      <div className="px-4 pt-11 pb-4 flex items-center gap-3 border-b flex-shrink-0"
        style={{ background: c.surface, borderColor: c.border }}>
        <button onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0 active:scale-90 transition-transform"
          style={{ background: c.surface2, color: c.text }}>
          <ArrowLeft size={18} strokeWidth={2.5}/>
        </button>
        <div className="flex-1">
          <h2 className="text-[16px] font-extrabold" style={{ color: c.text }}>Trip History</h2>
          <p className="text-[10.5px] font-semibold" style={{ color: c.faint }}>{monthTrips.length} trips in {MONTHS[viewMonth]}</p>
        </div>
        <div className="w-9 h-9 flex items-center justify-center rounded-full"
          style={{ background: c.accentBg, color: c.accent }}>
          <Calendar size={17} strokeWidth={2.5}/>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden">

        {/* ── Month Stats Banner ── */}
        <div className="mx-4 mt-4 rounded-[20px] overflow-hidden"
          style={{ background:`linear-gradient(135deg,${c.accent}ee,#1E40AF)`, boxShadow:`0 8px 28px ${c.accent}44` }}>
          <div className="px-5 py-4">
            <p className="text-[10px] font-extrabold text-white/55 mb-3 uppercase tracking-widest">{MONTHS[viewMonth]} {viewYear} Summary</p>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label:'Trips',    value: monthTrips.length, icon:<Truck size={14}/> },
                { label:'Distance', value:`${monthDistance}km`, icon:<Navigation size={14}/> },
                { label:'Packages', value: monthPkg, icon:<Package size={14}/> },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center gap-1 rounded-[12px] py-2.5"
                  style={{ background:'rgba(255,255,255,0.12)' }}>
                  <span className="text-white/70">{s.icon}</span>
                  <span className="text-[15px] font-extrabold text-white">{s.value}</span>
                  <span className="text-[9px] font-bold text-white/55 uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-bold text-white/60">Delivery Success</span>
                <span className="text-[10px] font-extrabold text-white">
                  {monthPkg > 0 ? Math.round((monthDel/monthPkg)*100) : 0}%
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.15)' }}>
                <div className="h-full rounded-full th-bar-fill"
                  style={{ '--w':`${monthPkg > 0 ? Math.round((monthDel/monthPkg)*100) : 0}%`, background:'rgba(255,255,255,0.85)' } as any}/>
              </div>
            </div>
          </div>
        </div>

        {/* ── Calendar ── */}
        <div className="mx-4 mt-4 rounded-[20px] border overflow-hidden"
          style={{ background: c.surface, borderColor: c.border }}>
          {/* Month nav */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <button onClick={prevMonth}
              className="w-8 h-8 flex items-center justify-center rounded-full active:scale-90 transition-transform"
              style={{ background: c.surface2, color: c.text }}>
              <ChevronLeft size={16} strokeWidth={2.5}/>
            </button>
            <p className="text-[14px] font-extrabold" style={{ color: c.text }}>{MONTHS[viewMonth]} {viewYear}</p>
            <button onClick={nextMonth}
              className="w-8 h-8 flex items-center justify-center rounded-full active:scale-90 transition-transform"
              style={{ background: c.surface2, color: c.text }}>
              <ChevronRight size={16} strokeWidth={2.5}/>
            </button>
          </div>
          {/* Day labels */}
          <div className="grid grid-cols-7 px-3 pb-1">
            {DAY_LABELS.map((d, i) => (
              <div key={i} className="flex items-center justify-center">
                <span className="text-[10px] font-bold" style={{ color: c.faint }}>{d}</span>
              </div>
            ))}
          </div>
          {/* Day cells */}
          <div className="grid grid-cols-7 px-3 pb-4 gap-y-1">
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`}/>)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const d = i + 1;
              const key = dayKey(d);
              const hasTrip = hasTripOnDay(d);
              const isSelected = selectedDay === key;
              const isTodayDay = isToday(d);
              return (
                <button key={d}
                  onClick={() => setSelectedDay(isSelected ? null : key)}
                  className="relative flex flex-col items-center justify-center py-1 rounded-[10px] transition-all duration-150 active:scale-90"
                  style={{ background: isSelected ? c.accent : isTodayDay && !isSelected ? c.accentBg : 'transparent', minHeight: 36 }}>
                  <span className="text-[12px] font-bold"
                    style={{ color: isSelected ? '#fff' : isTodayDay ? c.accent : hasTrip ? c.text : c.faint }}>
                    {d}
                  </span>
                  {hasTrip && !isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ background: isTodayDay ? c.accent : c.green }}/>
                  )}
                  {hasTrip && isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ background:'rgba(255,255,255,0.6)' }}/>
                  )}
                  {!hasTrip && <span className="w-1.5 h-1.5 mt-0.5"/>}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Route Cards List ── */}
        <div className="px-4 mt-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-extrabold" style={{ color: c.text }}>
              {selectedDay
                ? (() => { const dt = parseDate(selectedDay); return `${dt.getDate()} ${MONTHS[dt.getMonth()].slice(0,3)} ${dt.getFullYear()}`; })()
                : `${MONTHS[viewMonth]} Routes`}
            </p>
            {selectedDay && (
              <button onClick={() => setSelectedDay(null)}
                className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                style={{ background: c.surface2, color: c.faint }}>
                Clear
              </button>
            )}
          </div>

          {visibleTrips.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: c.surface2 }}>
                <Truck size={22} style={{ color: c.faint }}/>
              </div>
              <p className="text-[13px] font-bold" style={{ color: c.faint }}>No routes on this day</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {visibleTrips.map(trip => {
                const isIP = trip.status === 'in-progress';
                const isCompleted = trip.status === 'completed';
                const accentColor = isIP ? c.accent : isCompleted ? c.green : c.amber;
                const pct = trip.packages > 0 ? Math.round((trip.delivered / trip.packages) * 100) : 0;
                const donePct = trip.stopHistory.filter(s => s.type === 'DELIVERY' && s.arrivalTime !== '—').length;
                const totalDelivery = trip.stopHistory.filter(s => s.type === 'DELIVERY').length;

                return (
                  <button key={trip.id}
                    onClick={() => setSelectedTrip(trip)}
                    className="w-full text-left rounded-[18px] border overflow-hidden active:scale-[0.98] transition-transform duration-150"
                    style={{
                      background: c.surface,
                      borderColor: isIP ? `${c.accent}44` : isCompleted ? `${c.green}30` : c.border,
                      boxShadow: isIP ? `0 4px 20px ${c.accent}18` : 'none',
                    }}>

                    {/* Top accent bar */}
                    <div className="h-[3px] w-full"
                      style={{ background: isIP
                        ? `linear-gradient(90deg,${c.accent},${c.green})`
                        : isCompleted
                          ? `linear-gradient(90deg,${c.green},${c.green}66)`
                          : `linear-gradient(90deg,${c.green}88,${c.amber})` }}/>

                    <div className="p-4">
                      {/* Row 1: ID + status + chevron */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background: isIP ? c.accentBg : isCompleted ? c.greenBg : c.amberBg }}>
                            <Truck size={14} strokeWidth={2.5} style={{ color: accentColor }}/>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[14px] font-extrabold leading-tight truncate" style={{ color: c.text }}>
                              Route {trip.route}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5">
                              <MapPin size={9} style={{ color: c.faint }}/>
                              <p className="text-[10px] font-semibold truncate" style={{ color: c.faint }}>{trip.area}</p>
                            </div>
                          </div>
                        </div>
                        {/* Status badge */}
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full flex-shrink-0"
                          style={{ background: isIP ? c.accentBg : isCompleted ? c.greenBg : c.amberBg }}>
                          {isIP && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: c.accent }}/>}
                          <span className="text-[9px] font-extrabold tracking-wider" style={{ color: accentColor }}>
                            {isIP ? 'LIVE' : isCompleted ? 'DONE' : 'PARTIAL'}
                          </span>
                        </div>
                        {/* Chevron */}
                        <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: c.surface2 }}>
                          <ChevronRightIcon size={13} strokeWidth={2.5} style={{ color: c.accent }}/>
                        </div>
                      </div>

                      {/* Row 2: Stats chips */}
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl" style={{ background: c.surface2 }}>
                          <Navigation size={10} strokeWidth={2.5} style={{ color: c.accent }}/>
                          <span className="text-[11px] font-bold" style={{ color: c.text2 }}>{trip.distance}</span>
                        </div>
                        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl" style={{ background: c.surface2 }}>
                          <MapPin size={10} strokeWidth={2.5} style={{ color: c.accent }}/>
                          <span className="text-[11px] font-bold" style={{ color: c.text2 }}>{trip.stops} stops</span>
                        </div>
                        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl" style={{ background: c.surface2 }}>
                          <Clock size={10} strokeWidth={2.5} style={{ color: c.accent }}/>
                          <span className="text-[11px] font-bold" style={{ color: c.text2 }}>{trip.duration}</span>
                        </div>
                        <div className="ml-auto flex items-center gap-1 flex-shrink-0">
                          <span className="text-[10px] font-bold" style={{ color: c.faint }}>
                            {parseDate(trip.date).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}
                          </span>
                        </div>
                      </div>

                      {/* Row 3: Progress bar */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9.5px] font-bold" style={{ color: c.faint }}>
                            {isIP ? `${donePct} of ${totalDelivery} stops visited` : `${trip.delivered} of ${trip.packages} packages delivered`}
                          </span>
                          <span className="text-[9.5px] font-extrabold" style={{ color: accentColor }}>
                            {isIP ? `${totalDelivery > 0 ? Math.round((donePct/totalDelivery)*100) : 0}%` : `${pct}%`}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: c.surface2 }}>
                          <div className="h-full rounded-full"
                            style={{
                              width: isIP
                                ? `${totalDelivery > 0 ? Math.round((donePct/totalDelivery)*100) : 0}%`
                                : `${pct}%`,
                              background: isIP
                                ? `linear-gradient(90deg,${c.accent},${c.green})`
                                : isCompleted
                                  ? `linear-gradient(90deg,${c.green},${c.green}aa)`
                                  : `linear-gradient(90deg,${c.green}aa,${c.amber})`,
                              transition: 'width 0.5s ease',
                            }}/>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
