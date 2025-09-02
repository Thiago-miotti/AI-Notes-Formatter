import axios from 'axios';
import type { KeyboardEvent } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BiLoaderAlt } from 'react-icons/bi';
import { FaArrowRight } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '../ui/button';
import { MdContentCopy } from 'react-icons/md';
import {
   Tooltip,
   TooltipContent,
   TooltipTrigger,
} from '@/components/ui/tooltip';
import { toast } from 'sonner';

export type FormatterFormData = {
   prompt: string;
};

type ChatResponse = {
   message: string;
};

const NoteFormatter = () => {
   const [formattedNote, setFormattedNote] = useState('');
   const [isBotTyping, setIsBotTyping] = useState(false);
   const [error, setError] = useState('');
   const { register, handleSubmit, reset, formState } =
      useForm<FormatterFormData>();

   const onSubmit = async ({ prompt }: FormatterFormData) => {
      try {
         setIsBotTyping(true);
         setError('');
         setFormattedNote('');

         const { data } = await axios.post<ChatResponse>('/api/formatter', {
            prompt,
         });

         setFormattedNote(data.message);
      } catch (error) {
         console.error(error);
         setError('Something went wrong, try again!');
      } finally {
         setIsBotTyping(false);
         reset();
      }
   };

   const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         handleSubmit(onSubmit);
      }
   };

   const copyTextToClipboard = async (text: string) => {
      try {
         await navigator.clipboard.writeText(text);
         toast('Copied to clipboard!');
      } catch (err) {
         console.error('Failed to copy text: ', err);
      }
   };

   if (error) {
      return;
   }

   return (
      <div className="flex flex-col h-full">
         <div className="flex flex-col flex-1 gap-3 mb-10 overflow-y-auto">
            <div className="h-screen flex flex-col items-center justify-center gap-8 mx-4 mt-6">
               <div className="flex flex-col items-center gap-2 lg:mt-8 mt-36 text-center">
                  <p className="bg-gradient-to-r from-violet-700 via-purple-500 to-blue-600 bg-clip-text text-transparent text-5xl font-bold">
                     AI Notes Formatter
                  </p>
                  <p className="text-zinc-300 text-lg font-semibold mb-6">
                     Transforme notas básicas em resumos claros e úteis para
                     estudo.
                  </p>
               </div>
               <div className="flex flex-col lg:flex-row w-full items-center justify-center gap-12 mx-4">
                  <div className="w-full lg:w-1/2 h-80 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
                     <form
                        onSubmit={handleSubmit(onSubmit)}
                        onKeyDown={handleKeyDown}
                        className="flex gap-2 items-start px-4 rounded-2xl h-full"
                     >
                        <textarea
                           {...register('prompt', {
                              required: true,
                              validate: (data) => data.trim().length > 0,
                           })}
                           autoFocus
                           className="w-full h-72 border-0 focus:outline-0 resize-none text-zinc-400 my-4 overflow-y-auto"
                           placeholder="Cole suas anotações aqui..."
                           maxLength={1000}
                        />
                     </form>
                  </div>
                  <Button
                     onClick={handleSubmit(onSubmit)}
                     disabled={!formState.isValid || isBotTyping}
                     type="submit"
                     className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 cursor-pointer text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out flex items-center gap-2"
                  >
                     Formatar
                     {isBotTyping ? (
                        <BiLoaderAlt className="animate-spin" />
                     ) : (
                        <FaArrowRight />
                     )}
                  </Button>
                  <div className="w-full relative lg:w-1/2 h-80 overflow-y-auto bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700 text-zinc-400">
                     <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {formattedNote}
                     </ReactMarkdown>
                     {formattedNote && (
                        <Tooltip>
                           <TooltipTrigger asChild>
                              <Button
                                 className="absolute top-2 right-2 bg-gray-700/80 cursor-pointer hover:bg-gray-700/30"
                                 onClick={() =>
                                    copyTextToClipboard(formattedNote)
                                 }
                              >
                                 <MdContentCopy className="fill-gray-300" />
                              </Button>
                           </TooltipTrigger>
                           <TooltipContent>
                              <p>Copy to clipboard!</p>
                           </TooltipContent>
                        </Tooltip>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default NoteFormatter;
