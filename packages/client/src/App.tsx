import NoteFormatter from './components/noteFormatter/NoteFormatter';
import { Toaster } from '@/components/ui/sonner';

function App() {
   return (
      <div className="h-screen bg-gray-900">
         <NoteFormatter />

         <Toaster position="bottom-left" />
      </div>
   );
}

export default App;
