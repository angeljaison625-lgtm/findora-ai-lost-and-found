export type ReportType = 'lost' | 'found'
export type ItemReport = {
  id: string; type: ReportType; title: string; category: string; description: string;
  date: string; time: string; location: string; coordinates: [number, number];
  brand?: string; color?: string; status: 'active' | 'recovered'; image?: string;
}

export const categories = ['Backpacks', 'Electronics', 'Wallets', 'Keys', 'Jewellery', 'Bottles', 'Clothing', 'Other']

export const demoItems: ItemReport[] = [
  { id:'LN-8241', type:'lost', title:'Midnight NorthFace Backpack', category:'Backpacks', description:'Black 24L hiking backpack with cyan side pocket and small orange luggage tag.', date:'2026-12-07', time:'18:30', location:'Central Station, City Centre', coordinates:[51.5074,-0.1278], brand:'North Face', color:'Black', status:'active', image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop' },
  { id:'FN-3918', type:'found', title:'Black hiking backpack', category:'Backpacks', description:'Found backpack with cyan side compartment and orange name tag. Front has a reflective mountain logo.', date:'2026-12-08', time:'09:15', location:'Central Station south entrance', coordinates:[51.5058,-0.1238], brand:'North Face', color:'Black', status:'active', image:'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=900&auto=format&fit=crop' },
  { id:'LN-1120', type:'lost', title:'Sage green water bottle', category:'Bottles', description:'350ml insulated bottle with a silver lid, dents near the base and University sticker.', date:'2026-12-06', time:'14:10', location:'Riverside Library', coordinates:[51.5124,-0.1158], brand:'Hydro Flask', color:'Sage green', status:'active', image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&auto=format&fit=crop' },
  { id:'LN-9082', type:'lost', title:'White wireless earbuds', category:'Electronics', description:'White charging case with small blue scratch and removable silicone tips.', date:'2026-12-05', time:'08:20', location:'Northbridge Bus Stop', coordinates:[51.532,-0.111], brand:'Sony', color:'White', status:'active', image:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900&auto=format&fit=crop' },
]

export function getDemoItems(type?: ReportType) { const extra = JSON.parse(localStorage.getItem('findora-reports') || '[]') as ItemReport[]; const all = [...extra, ...demoItems]; return type ? all.filter(i => i.type === type) : all }
export function saveDemoReport(report: ItemReport) { const extra = JSON.parse(localStorage.getItem('findora-reports') || '[]') as ItemReport[]; localStorage.setItem('findora-reports', JSON.stringify([report, ...extra])) }
