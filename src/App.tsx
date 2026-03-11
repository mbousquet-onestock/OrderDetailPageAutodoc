import React from 'react';
import { 
  Package, 
  Truck, 
  User, 
  MapPin, 
  CreditCard, 
  History, 
  Search, 
  Filter, 
  ChevronDown, 
  MoreHorizontal, 
  Edit2, 
  ExternalLink,
  CheckCircle2,
  Clock,
  Box,
  Printer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface OrderItem {
  id: string;
  name: string;
  price: number;
  sku: string;
  status: 'Fulfilled' | 'Claimed' | 'Prepared' | 'New' | 'Replenishment';
  quantity: number;
  image: string;
}

interface PreparationGroup {
  source: string;
  sourceName: string;
  contact: string;
  shipment: string;
  status: string;
  items: OrderItem[];
  consolidationPlace?: string;
}

interface HistoryEvent {
  date: string;
  time: string;
  title: string;
  description: string;
  userInitials?: string;
  statusChange?: { from: string; to: string };
}

// --- Mock Data ---

const ORDER_ITEMS: OrderItem[] = [
  {
    id: '1',
    name: 'Booster NOCO Genius GB70 2000 A 12V',
    price: 229.95,
    sku: '1001123400004',
    status: 'Fulfilled',
    quantity: 1,
    image: 'https://cdn.onestock-retail.com/assets/demo/automotive/11616240.jpg'
  },
  {
    id: '2',
    name: 'BILSTEIN - B6 Performance shock absorber',
    price: 140.59,
    sku: '1001102000003',
    status: 'Replenishment',
    quantity: 1,
    image: 'https://cdn.onestock-retail.com/assets/demo/automotive/11610354.jpg'
  },
  {
    id: '3',
    name: 'NK Brake disc',
    price: 17.38,
    sku: '1001197600003',
    status: 'New',
    quantity: 1,
    image: 'https://cdn.onestock-retail.com/assets/demo/automotive/11616466.jpg'
  },
  {
    id: '4',
    name: 'Brake Pad Set, disc brake',
    price: 45.20,
    sku: '1001198400008',
    status: 'New',
    quantity: 1,
    image: 'https://cdn.onestock-retail.com/assets/demo/automotive/11619090.jpg'
  }
];

const PREPARATION_GROUPS: PreparationGroup[] = [
  {
    source: 'supplier_1',
    sourceName: 'Supplier 1',
    contact: 's1@autodoc.com | +49 30 8765 4321',
    shipment: 'mock',
    status: 'New',
    items: [ORDER_ITEMS[1]],
    consolidationPlace: 'Main Warehouse'
  },
  {
    source: 'main_warehouse',
    sourceName: 'Main Warehouse',
    contact: 'whs@autodoc.com | +49 30 8765 4321',
    shipment: 'mock',
    status: 'New',
    items: [ORDER_ITEMS[2], ORDER_ITEMS[3], ORDER_ITEMS[1]]
  },
  {
    source: 'supplier_2',
    sourceName: 'Supplier 2',
    contact: 's2@autodoc.com | +49 30 8765 4321',
    shipment: 'mock • mock69a7f1c1825ff69b3a6d87e9',
    status: 'Dispatched',
    items: [ORDER_ITEMS[0]]
  }
];

const HISTORY_EVENTS: HistoryEvent[] = [
  {
    date: '11/03/26',
    time: '14:43:40',
    title: 'Item removed from Main Warehouse',
    description: 'Removed item 1001123400004 from Main Warehouse',
    userInitials: 'M'
  },
  {
    date: '11/03/26',
    time: '14:36:29',
    title: 'Items added to Main Warehouse',
    description: 'Added 2 items (1001123400004, 1001102000003) with status Replenishment to Main Warehouse',
    userInitials: 'M'
  },
  {
    date: '04/03/26',
    time: '15:16:25',
    title: 'Modification of order line state',
    description: 'Stock location supplier_2 • Supplier 2 has changed the state of 1 order line 1001123400004 69a7f0d0a5cb8fb713b42f8c from Prepared to ',
    statusChange: { from: 'Prepared', to: 'Fulfilled' }
  },
  {
    date: '04/03/26',
    time: '15:16:25',
    title: 'State of parcel changed',
    description: 'Stock location supplier_2 • Supplier 2 has changed the state of the parcel 69a7f1c1825ff69b3a6d87e9 from Packed to ',
    statusChange: { from: 'Packed', to: 'Dispatched' },
    userInitials: 'M'
  },
  {
    date: '04/03/26',
    time: '15:16:22',
    title: 'Modification of order line state',
    description: 'State of 1 order line 1001123400004 69a7f0d0a5cb8fb713b42f8c has been changed from Claimed to ',
    statusChange: { from: 'Claimed', to: 'Prepared' },
    userInitials: 'M'
  }
];

// --- Components ---

interface PreparationGroupCardProps {
  group: PreparationGroup;
  key?: React.Key;
}

const PreparationGroupCard = ({ group }: PreparationGroupCardProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border border-gray-100 rounded-sm overflow-hidden">
      <div 
        className="bg-[#f8f9fa] p-3 flex items-center justify-between border-b border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center text-[#00a38d]">
            <Box size={16} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-800">{group.source} | {group.sourceName}</p>
            <p className="text-[10px] text-gray-400">{group.contact}</p>
            <p className="text-[10px] text-gray-400">Shipment: {group.shipment}</p>
          </div>
        </div>

        {group.consolidationPlace && (
          <div className="hidden md:flex flex-col items-center px-4 border-l border-r border-gray-200">
            <p className="text-[9px] text-gray-400 uppercase font-bold tracking-wider">Consolidation place</p>
            <p className="text-[11px] font-bold text-[#00a38d]">{group.consolidationPlace}</p>
          </div>
        )}

        <div className="flex items-center gap-4">
          <StatusBadge status={group.status} />
          {group.status === 'Dispatched' && (
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button className="px-3 py-1 text-[10px] font-bold text-gray-700 border border-gray-200 rounded-sm hover:bg-white">Track the parcel</button>
              <button className="p-1 text-gray-400"><Printer size={14} /></button>
            </div>
          )}
          <ChevronDown 
            size={14} 
            className={`text-gray-400 transition-transform duration-200 ${isOpen ? '' : '-rotate-90'}`} 
          />
        </div>
      </div>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="p-0 bg-white divide-y divide-gray-50">
              {group.items.map((item) => (
                <div key={item.id} className="p-4 flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-sm object-cover border border-gray-100" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h4 className="text-[11px] font-bold text-gray-800">{item.name}</h4>
                    <p className="text-[11px] font-bold text-gray-800">€{item.price}</p>
                    <p className="text-[10px] text-gray-400">{item.sku}</p>
                  </div>
                  <div className="flex items-center gap-12">
                    <StatusBadge status={item.status} />
                    <p className="text-[11px] text-gray-400">Qty <span className="text-gray-800 font-bold">{item.quantity}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatusBadge = ({ status, className = "" }: { status: string, className?: string }) => {
  const colors: Record<string, string> = {
    Fulfilled: 'bg-[#e6f6f4] text-[#00a38d]',
    Claimed: 'bg-[#e1f5fe] text-[#039be5]',
    Dispatched: 'bg-[#e6f6f4] text-[#00a38d]',
    New: 'bg-gray-100 text-gray-500',
    Processing: 'bg-gray-100 text-gray-500',
    'Not packed': 'bg-[#fff3e0] text-[#fb8c00]',
    Prepared: 'bg-[#f3e5f5] text-[#8e24aa]',
    Packed: 'bg-[#e8f5e9] text-[#43a047]',
    Replenishment: 'bg-[#e3f2fd] text-[#2196f3]',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight ${colors[status] || 'bg-gray-100 text-gray-500'} ${className}`}>
      {status}
    </span>
  );
};

const SectionHeader = ({ title, count, action }: { title: string, count?: number, action?: React.ReactNode }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
      <h2 className="text-sm font-bold text-gray-800">{title}</h2>
      {count !== undefined && <span className="text-xs text-gray-400 font-bold">{count}</span>}
    </div>
    {action}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f7f6] text-[#333] font-sans p-6">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* Top Info Bar - Full Width */}
        <div className="bg-white rounded-sm border border-gray-200 p-4 shadow-sm">
          <div className="grid grid-cols-4 gap-4 text-[10px] mb-4">
            <div>
              <p className="text-gray-400 mb-1">Creation date</p>
              <p className="font-bold text-gray-800">04/03/2026 09:42</p>
            </div>
            <div>
              <p className="text-gray-400 mb-1">Customer details</p>
              <p className="font-bold text-gray-800">Sebastian Schneider, +49 172 9876543, alertes_os@onestock-retail.com</p>
            </div>
            <div>
              <p className="text-gray-400 mb-1">Billing address</p>
              <p className="font-bold text-gray-800 truncate">Herr Sebastian Schneider, Am Sandtorkai 37, 20457 Hamburg, Germany, +4...</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 mb-1">Total price</p>
              <p className="font-bold text-sm text-gray-800">
                €{ORDER_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
              </p>
            </div>
          </div>
          
          <div className="bg-[#f8f9fa] rounded-sm p-3 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-gray-200 rounded-sm flex items-center justify-center text-[#039be5]">
                <Truck size={20} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-800">standard | Am Sandtorkai 37 | 20457 | Hamburg</p>
                <p className="text-[10px] text-gray-400">1773045720</p>
                <p className="text-[10px] text-gray-400 uppercase">SFS-001</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Processing</span>
              <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Progress Stepper */}
            <div className="bg-white rounded-sm border border-gray-200 p-8 shadow-sm">
            <div className="relative flex justify-between items-start">
              {/* Line */}
              <div className="absolute top-4 left-[10%] right-[10%] h-0.5 bg-gray-100 -z-0">
                <div className="h-full bg-[#00a38d] w-1/2"></div>
              </div>
              
              {[
                { label: 'Created', date: '04/03/2026', completed: true },
                { label: 'Orchestrated', date: null, completed: true, subDates: ['04/03/2026', '04/03/2026'] },
                { label: 'Prepared', date: null, completed: false },
                { label: 'Dispatched', date: null, completed: false, eta: '09/03/2026' }
              ].map((step, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center w-32">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    step.completed ? 'bg-[#00a38d] text-white' : 'bg-white border-2 border-gray-200 text-gray-300'
                  }`}>
                    {step.completed ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 rounded-full bg-gray-300"></div>}
                  </div>
                  <p className={`text-[11px] font-bold ${step.completed ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</p>
                  {step.date && <p className="text-[10px] text-gray-400 mt-1">{step.date}</p>}
                  {step.subDates && step.subDates.map((d, j) => (
                    <p key={j} className="text-[10px] text-gray-400 flex items-center gap-1 mt-0.5 justify-center">
                      <Clock size={10} /> {d}
                    </p>
                  ))}
                  {step.eta && <p className="text-[10px] text-gray-700 font-bold mt-1 uppercase">ETA : {step.eta}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Items Section */}
          <div className="bg-white rounded-sm border border-gray-200 p-4 shadow-sm">
            <SectionHeader 
              title="Items" 
              count={ORDER_ITEMS.length} 
              action={
                <button className="flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-gray-600 border border-gray-200 rounded-sm hover:bg-gray-50">
                  <Edit2 size={12} /> Edit multiple items <ChevronDown size={12} />
                </button>
              }
            />
            <div className="divide-y divide-gray-100">
              {ORDER_ITEMS.map((item) => (
                <div key={item.id} className="py-4 flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-sm object-cover border border-gray-100" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h3 className="text-[11px] font-bold text-gray-800">{item.name}</h3>
                    <p className="text-[11px] font-bold text-gray-800 mt-0.5">€{item.price}</p>
                    <p className="text-[10px] text-gray-400">{item.sku}</p>
                  </div>
                  <div className="flex items-center gap-12">
                    <StatusBadge status={item.status} />
                    <div className="text-right min-w-[60px]">
                      <p className="text-[11px] text-gray-400">Qty <span className="text-gray-800 font-bold">{item.quantity}</span></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Preparation Section */}
          <div className="bg-white rounded-sm border border-gray-200 p-4 shadow-sm">
            <SectionHeader title="Preparation" count={PREPARATION_GROUPS.length} />
            <div className="space-y-4">
              {PREPARATION_GROUPS.map((group, i) => (
                <PreparationGroupCard key={i} group={group} />
              ))}
            </div>
          </div>

          {/* History Section */}
          <div className="bg-white rounded-sm border border-gray-200 p-4 shadow-sm">
            <SectionHeader title="History" />
            <div className="flex items-center gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="w-full pl-9 pr-4 py-1.5 text-[11px] bg-white border border-gray-200 rounded-sm focus:outline-none"
                />
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-gray-600 border border-gray-200 rounded-sm hover:bg-gray-50">
                <Filter size={14} /> Filter
              </button>
            </div>
            
            <div className="space-y-6 relative before:absolute before:left-[71px] before:top-2 before:bottom-2 before:w-px before:bg-gray-100">
              {HISTORY_EVENTS.map((event, i) => (
                <div key={i} className="flex gap-4 relative">
                  <div className="w-14 text-right pt-1">
                    <p className="text-[10px] font-bold text-gray-800">{event.date}</p>
                    <p className="text-[10px] text-gray-400">{event.time}</p>
                  </div>
                  <div className="relative z-10 w-2 h-2 rounded-full bg-[#00a38d] mt-2 outline outline-4 outline-white"></div>
                  <div className="flex-1 flex justify-between items-start pt-1">
                    <div className="text-[11px]">
                      <h4 className="font-bold text-gray-800 mb-1">{event.title}</h4>
                      <p className="text-gray-500 leading-relaxed">
                        {event.description}
                        {event.statusChange && (
                          <>
                            from <StatusBadge status={event.statusChange.from} className="normal-case font-medium" /> to <StatusBadge status={event.statusChange.to} className="normal-case font-medium" />
                          </>
                        )}
                      </p>
                    </div>
                    {event.userInitials && (
                      <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-400">
                        {event.userInitials}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Order Information */}
          <div className="bg-white rounded-sm border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-800">Order information</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History size={16} className="text-gray-400" />
                  <span className="text-[11px] font-bold">Summary</span>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status="Processing" />
                </div>
              </div>
              
              <div className="space-y-3">
                <StatusBadge status="Not packed" />
                {[
                  { label: 'Creation date', value: '04/03/2026 09:42' },
                  { label: 'Type', value: 'Home Delivery' },
                  { label: 'Delivery method', value: 'standard' },
                  { label: 'Carrier', value: 'mock' },
                  { label: 'Sales channel', value: 'sc_de' },
                  { label: 'Promised delivery date', value: '09/03/2026 09:42' }
                ].map((row, i) => (
                  <div key={i} className="flex justify-between text-[11px]">
                    <span className="text-gray-400">{row.label}</span>
                    <span className="font-bold text-gray-800">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="bg-white rounded-sm border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User size={16} className="text-gray-400" />
                <h2 className="text-sm font-bold text-gray-800">Customer details</h2>
              </div>
              <button className="text-gray-400"><Edit2 size={14} /></button>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-bold text-gray-800">Sebastian Schneider</p>
              <p className="text-[11px] text-gray-600">+49 172 9876543</p>
              <p className="text-[11px] text-gray-600">alertes_os@onestock-retail.com</p>
              
              <div className="mt-4 p-3 bg-[#f8f9fa] rounded-sm border border-gray-100 flex items-center justify-between">
                <span className="text-[10px] text-gray-500">This customer has already placed orders</span>
                <button className="flex items-center gap-1 text-[10px] font-bold text-gray-700 border border-gray-200 px-2 py-1 rounded-sm bg-white">
                  <ExternalLink size={12} /> 6 orders
                </button>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-sm border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#00a38d] rounded-bl-full opacity-10"></div>
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400" />
                <h2 className="text-sm font-bold text-gray-800">Shipping address</h2>
              </div>
              <button className="text-gray-400"><Edit2 size={14} /></button>
            </div>
            <div className="p-4 text-[11px] text-gray-600 space-y-1">
              <p className="font-bold text-gray-800">Herr Sebastian Schneider</p>
              <p>Am Sandtorkai 37</p>
              <p>20457 Hamburg</p>
              <p>Germany</p>
              <p className="pt-1">+49 172 9876543</p>
              <p>alertes_os@onestock-retail.com</p>
            </div>
          </div>

          {/* Billing */}
          <div className="bg-white rounded-sm border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-gray-400" />
                <h2 className="text-sm font-bold text-gray-800">Billing</h2>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-400 uppercase">Billing address</span>
                <button className="text-gray-400"><Edit2 size={14} /></button>
              </div>
              <div className="text-[11px] text-gray-600 space-y-1 mb-6">
                <p className="font-bold text-gray-800">Herr Sebastian Schneider</p>
                <p>Am Sandtorkai 37</p>
                <p>20457 Hamburg</p>
                <p>Germany</p>
                <p className="pt-1">+49 172 9876543</p>
                <p>alertes_os@onestock-retail.com</p>
              </div>
              
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Subtotal - 4 items</span>
                  <span className="font-bold text-gray-800">€402.87</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Shipping fees</span>
                  <span className="font-bold text-gray-800">€10.00</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-gray-100 text-gray-800">
                  <span>Total amount</span>
                  <span>€412.87</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
);
}
