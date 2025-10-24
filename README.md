
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

idee:

Informazioni Raccogliute
Creare un'applicazione web responsiva per PC e mobile
Funzionalità principale: creazione albero genealogico stile mappa concettuale
Dati da memorizzare: nome, cognome, data nascita, data morte, immagine
Funzionalità aggiuntive: fogli di testo stile Word, link nella sidebar
Tech stack: Next.js, React, Prisma

Piano di Sviluppo

1. Setup del Progetto Next.js
bash

Run
Copy code
npx create-next-app@latest genealogical-tree-app --typescript --tailwind --eslint --app
cd genealogical-tree-app
npm install prisma @prisma/client

2. Configurazione Database con Prisma
bash

Run
Copy code
npx prisma init
npm install @prisma/client

3. Schema del Database (schema.prisma)
prisma

Run
Copy code
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model Person {
  id          Int      @id @default(autoincrement())
  firstName   String
  lastName    String
  birthDate   DateTime
  deathDate   DateTime?
  imageUrl    String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  parent      Person?  @relation("ParentChild", fields: [parentId], references: [id])
  parentId    Int?
  children    Person[] @relation("ParentChild")
  
  notes       Note[]
  links       Link[]
}

model Note {
  id        Int      @id @default(autoincrement())
  title     String
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  person    Person   @relation(fields: [personId], references: [id])
  personId  Int
}

model Link {
  id        Int      @id @default(autoincrement())
  title     String
  url       String
  createdAt DateTime @default(now())
  person    Person   @relation(fields: [personId], references: [id])
  personId  Int
}

4. Componenti Principali da Creare
Layout Principale:

Responsive design con sidebar collassabile su mobile
Header con titolo e menu
Sidebar per navigazione e link aggiuntivi
Area principale per l'albero genealogico
Componenti React:

FamilyTree - Visualizzazione albero genealogico interattivo
PersonCard - Card per ogni persona con dati e immagine
PersonForm - Form per aggiungere/modificare persone
RichTextEditor - Editor per fogli di testo stile Word
SidebarLinks - Gestione link nella sidebar
ImageUpload - Componente per upload immagini

5. Funzionalità da Implementare
Core Features:

✅ Creazione e modifica persone
✅ Upload immagini profilo
✅ Visualizzazione albero genealogico interattivo
✅ Drag & drop per riorganizzare l'albero
✅ Zoom e pan della visualizzazione
Additional Features:

✅ Editor di testo avanzato per note
✅ Gestione link nella sidebar
✅ Responsive design per mobile/desktop
✅ Salvataggio automatico
✅ Esportazione dati

6. Librerie da Installare
bash

Run
Copy code
npm install react-dnd react-dnd-html5-backend react-flow-renderer
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-link
npm install lucide-react date-fns
npm install react-modal react-dropzone
7. Struttura dei File

Run
Copy code
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    FamilyTree.tsx
    PersonCard.tsx
    PersonForm.tsx
    RichTextEditor.tsx
    Sidebar.tsx
    ImageUpload.tsx
  lib/
    prisma.ts
    utils.ts
  types/
    index.ts

8. Steps di Implementazione
Setup Database e Prisma Client
Componente Layout Responsive
Sistema di Gestione Stato (Context API)
Componente FamilyTree con React Flow
Form per Aggiunta/Modifica Persone
Sistema Upload Immagini
Editor Testo Rich (Tiptap)
Gestione Link Sidebar
Responsive Design Ottimizzazione
Testing e Debug

9. Dipendenze da Considerare
Prisma per il database
React Flow per visualizzazione albero
Tiptap per editor testo
React DnD per drag and drop
Lucide React per icone
Date-fns per gestione date

10. Follow-up Steps
Test su dispositivi mobile e desktop
Ottimizzazione performance per alberi grandi
Implementazione backup/export dati
Documentazione utilizzo
Deployment su Vercel