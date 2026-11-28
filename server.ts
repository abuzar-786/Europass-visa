import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { VisaApplication } from './src/types.js';

// Resolve directory names for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Database file path
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'visa_applications.json');

// Prepopulate initial data
const INITIAL_APPLICATIONS: VisaApplication[] = [
  {
    name: "SANDEEP KUMAR MISHRA",
    applicationNumber: "LU4294301640",
    email: "sandeep.mishra@eu-secretariat.org",
    phone: "+352 621 889 443",
    issuingAuthority: "Luxembourg",
    purposeOfVisit: "Employment",
    dateOfBirth: "10/10/1988",
    passportNumber: "AS472484",
    passportIssueDate: "20/05/2026",
    passportExpiryDate: "19/05/2036",
    salary: 3205,
    status: "Approved",
    createdAt: new Date('2026-07-10T12:00:00Z').toISOString()
  },
  {
    name: "ELENA SVENSSON",
    applicationNumber: "SE9830214059",
    email: "elena.svensson@example.se",
    phone: "+46 8 123 4567",
    issuingAuthority: "Sweden",
    purposeOfVisit: "Tourism",
    dateOfBirth: "15/04/1992",
    passportNumber: "SE4829302",
    passportIssueDate: "12/02/2025",
    passportExpiryDate: "12/02/2035",
    salary: 4500,
    status: "Under Review",
    createdAt: new Date('2026-07-11T14:30:00Z').toISOString()
  },
  {
    name: "MATEO SILVA",
    applicationNumber: "PT8204918230",
    email: "mateo.silva@example.pt",
    phone: "+351 912 345 678",
    issuingAuthority: "Portugal",
    purposeOfVisit: "Study",
    dateOfBirth: "08/09/2001",
    passportNumber: "PT923841",
    passportIssueDate: "30/06/2023",
    passportExpiryDate: "30/06/2033",
    salary: 0,
    status: "Pending",
    createdAt: new Date('2026-07-12T09:15:00Z').toISOString()
  }
];

// Ensure the data directory and file exist with initial data
function initDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_APPLICATIONS, null, 2), 'utf-8');
    console.log("Database initialized with default applications.");
  }
}

initDatabase();

// Read applications helper
function getApplications(): VisaApplication[] {
  try {
    initDatabase();
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database file", error);
    return INITIAL_APPLICATIONS;
  }
}

// Write applications helper
function saveApplications(apps: VisaApplication[]) {
  try {
    initDatabase();
    fs.writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2), 'utf-8');
  } catch (error) {
    console.error("Error writing to database file", error);
  }
}

// API Routes

// GET all visa applications
app.get('/api/visa-applications', (req, res) => {
  const apps = getApplications();
  res.json(apps);
});

// GET visa application by Application Number
app.get('/api/visa-applications/:appNumber', (req, res) => {
  const appNumber = req.params.appNumber.toUpperCase();
  const apps = getApplications();
  const found = apps.find(a => a.applicationNumber.toUpperCase() === appNumber);
  
  if (found) {
    res.json(found);
  } else {
    res.status(404).json({ error: `Visa application ${appNumber} not found.` });
  }
});

// POST a new visa application
app.post('/api/visa-applications', (req, res) => {
  const newApp: VisaApplication = req.body;
  
  if (!newApp.name || !newApp.applicationNumber || !newApp.issuingAuthority) {
    return res.status(400).json({ error: "Missing required fields (Name, Application Number, or Issuing Authority)" });
  }
  
  const apps = getApplications();
  const exists = apps.some(a => a.applicationNumber.toUpperCase() === newApp.applicationNumber.toUpperCase());
  
  if (exists) {
    return res.status(409).json({ error: `Application with number ${newApp.applicationNumber} already exists.` });
  }
  
  const applicationToSave = {
    ...newApp,
    applicationNumber: newApp.applicationNumber.toUpperCase(),
    createdAt: newApp.createdAt || new Date().toISOString()
  };
  
  apps.push(applicationToSave);
  saveApplications(apps);
  
  res.status(211).json(applicationToSave);
});

// PUT (update) an existing visa application
app.put('/api/visa-applications/:appNumber', (req, res) => {
  const appNumber = req.params.appNumber.toUpperCase();
  const updatedData: VisaApplication = req.body;
  
  const apps = getApplications();
  const index = apps.findIndex(a => a.applicationNumber.toUpperCase() === appNumber);
  
  if (index === -1) {
    return res.status(404).json({ error: `Visa application ${appNumber} not found.` });
  }
  
  apps[index] = {
    ...apps[index],
    ...updatedData,
    applicationNumber: appNumber, // Ensure applicationNumber cannot be accidentally changed to mismatch route
  };
  
  saveApplications(apps);
  res.json(apps[index]);
});

// DELETE a visa application
app.delete('/api/visa-applications/:appNumber', (req, res) => {
  const appNumber = req.params.appNumber.toUpperCase();
  const apps = getApplications();
  const filteredApps = apps.filter(a => a.applicationNumber.toUpperCase() !== appNumber);
  
  if (filteredApps.length === apps.length) {
    return res.status(404).json({ error: `Visa application ${appNumber} not found.` });
  }
  
  saveApplications(filteredApps);
  res.json({ message: `Visa application ${appNumber} successfully deleted.` });
});


// Serve Frontend assets using Vite in Development or Static Server in Production
async function bootstrap() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
      plugins: [
        {
          name: 'disable-vite-client-ws',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs')) {
              return code.replace(
                'transport.connect(createHMRHandler(handleMessage));',
                '// HMR WebSocket disabled'
              );
            }
          },
        },
      ],
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Static production folder 'dist' serving active.");
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch(err => {
  console.error("Bootstrap failure:", err);
});
