import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Footer from '../components/Footer'
import ButtonAction from '../components/ButtonAction';
import { useState, useEffect } from 'react'
import groq from 'groq'
import client from '../lib/client'

const Home: NextPage = () => {
  const [showJobsModal, setShowJobsModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [week, setWeek] = useState('Last Week');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());

  useEffect(() => {
    if (showJobsModal) {
      fetchJobs();
      handleWeekChange(week);
    }
  }, [showJobsModal, week]);

  const fetchJobs = async () => {
    try {
      const jobsData = await client.fetch(groq`
        *[_type == "job" && status == "done" && dateTime(dateStart) > dateTime(now()) - 60*60*24*15] | order(dateStart desc){
          _id,
          supervisor,
          title,
          address,
          postcode,
          dateStart,
          dateFinished,
          guysAmount,
          guyType,
          status,
          "imageClient": client->image,
          "normalRate": client->normalRate,
          "guys": guys[]->{name,phone,profileImage}
        }
      `);
      setJobs(jobsData);
    } catch (error) {
      console.error('Erro ao buscar trabalhos:', error);
    }
  };

  const handleWeekChange = (selectedWeek: string) => {
    setWeek(selectedWeek);
    if (selectedWeek === 'This Week') {
      const today = new Date();
      const currentDay = today.getDay() || 7;
      const currentWeekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay + 1);
      const currentWeekEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (7 - currentDay));
      setStartDate(currentWeekStart);
      setEndDate(currentWeekEnd);
    } else if (selectedWeek === 'Last Week') {
      const today = new Date();
      const currentDay = today.getDay() || 7;
      const lastWeekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay - 6);
      const lastWeekEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay);
      setStartDate(lastWeekStart);
      setEndDate(lastWeekEnd);
    }
  };

  const filteredJobs = jobs.filter((job: any) => {
    const jobStartDate = new Date(job.dateStart);
    return jobStartDate >= startDate && jobStartDate <= endDate;
  });

  const getUniqueWorkersFromJobs = (jobs: any[]) => {
    const workersMap = new Map<string, any>();
    for (const job of jobs) {
      const workers = job.guys;
      if (workers) {
        for (const worker of workers) {
          if (!workersMap.has(worker.name)) {
            workersMap.set(worker.name, worker);
          }
        }
      }
    }
    return Array.from(workersMap.values()).sort((a: any, b: any) =>
      a.name.localeCompare(b.name)
    );
  };

  const uniqueWorkers = getUniqueWorkersFromJobs(filteredJobs);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
  <div>
    <Head>
        <title>Fox Install</title>
        <link rel="icon" href="/favicon.png" />

        <meta 
        name="description" 
        content="Fox Install: Precision office furniture installations and relocations across Europe. 
        Trusted by top brands like Apple and Google. Transforming spaces, ensuring quality and efficiency." />

        <meta
          property="og:image"
          content="/favicon.png"
        />
        <meta name="og:title" content="Fox Install"/>
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <header className="bg-black text-white p-4 sm:px-20 px-6 flex justify-between z-50 w-full fixed">
        <div className='flex items-center flex-row'>
          <div className='sm:w-20 w-16'>
            <Image src="/favicon.png" alt="Vercel Logo" width={82} height={72} />
          </div>
          <div className='p-2 flex flex-col'>
            <h1 className="text-xl sm:text-4xl font-bold">
              <span className='text-orange'>Fox</span> Install
            </h1>
            <p className="italic text-orange">Less Talk, More Work</p>
          </div>
        </div>
        <div className='invisible sm:visible w-0 sm:w-44 flex'>
          <ButtonAction 
              label="Request a Quote" 
              onClick={() => console.log("Button clicked!")}
          />
        </div>
      </header>
    <div className="flex min-h-screen flex-col py-2 bg-black text-white">
 
      <main className="flex flex-col items-end justify-center min-h-screen w-full px-4 md:px-20 p-6">
        <div className='bg-black z-10 flex flex-col w-full md:w-1/2 p-6 md:p-20 rounded-lg bg-opacity-80 '>
        <div className='flex flex-col md:items-center md:flex-row'>
          <div className='flex flex-col'>
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className='text-orange'>Fox</span> Install
            </h1>
          </div>
        </div>
          <h1 className='text-2xl py-6 font-bold'>EXCELLENCE IN OFFICE EVOLUTIONS</h1>
          <p className='leading-relaxed'>
          Specialists in furniture installations and office transitions across the UK and Europe. 
          We're the trusted partner for industry leaders, delivering with meticulous precision and 
          unwavering passion.
          </p>
          <div className='pt-10'>
                <ButtonAction 
                  label="Request a Quote" 
                  onClick={() => console.log("Button clicked!")}
              />
          </div>
          
        </div>   
      </main>
      <Image src="/bg.jpeg" layout="fill" objectFit="cover" alt="Background" />
      <section className="mt-20 px-8 text-center">
        <h2 className="text-6xl font-bold p-8">Who We Are</h2>
        <p>
          Established in London, Fox Service Group Limited proudly stands as the go-to choice for industry leaders 
          such as Apple, Google, and L'Oréal for premium office furniture installation. With over six years in the fray, 
          we're committed to delivering flawless solutions in installations, office moves, and furniture removals.
        </p>
      </section>
      <section className="pb-32 pt-10 px-8 text-center">
        <h2 className="text-3xl font-bold p-8">Our Mission</h2>
        <p>
        To empower businesses in transforming their offices, all while eliminating any additional fuss. 
        We value our team and assure commitment to deadlines, ensuring each project is executed with efficiency 
        and excellence.
        </p>
      </section>
      <section className="py-20 px-8 bg-white text-black flex flex-col lg:flex-row gap-8">
        <h2 className="text-6xl font-bold mb-4 text-center py-10 text-orange ">Services</h2>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
        <div className='text-center flex justify-center'>
          <Image src="/drill.svg" width={220} height={220} alt="Background" />
        </div>
         <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Furniture Installation</p>
              <p className="text-gray-500 font-medium">We pay careful attention to details, 
              ensuring quality installation while avoiding damage to walls and property.</p>
            </div>
          </div>
        </div>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
        <div className='text-center flex justify-center'>
          <Image src="/truck-svgrepo-com.svg" width={220} height={220} alt="Truck" />
        </div>
         <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Office Relocation</p>
              <p className="text-gray-500 font-medium">We make office moves smooth, 
              taking the stress out of relocating.</p>
            </div>
          </div>
        </div>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
          <div className='text-center flex justify-center'>
            <Image src="/box.svg" width={220} height={220} alt="Truck" />
          </div>
          <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Furniture Removal</p>
              <p className="text-gray-500 font-medium">Safe and efficient furniture removal services to meet your needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Botão para abrir modal de trabalhos realizados */}
      <section className="py-10 px-8 text-center bg-gray-900">
        <h2 className="text-3xl font-bold mb-6 text-white">Nossos Trabalhos Realizados</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Veja alguns dos nossos projetos mais recentes e bem-sucedidos. 
          Nossa equipe tem orgulho de cada instalação e relocação que realizamos.
        </p>
        <ButtonAction 
          label="Ver Trabalhos Realizados" 
          onClick={() => setShowJobsModal(true)}
        />
      </section>

      <section id="contact-form" className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <form>
          {/* Form elements here. Use Next.js API routes or any backend for handling form submission */}
        </form>
      </section>

      <section className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Locations We've Served</h2>
        {/* Integrate map showing points of previous projects */}
      </section>
      <Footer/>

      {/* Modal de Trabalhos Realizados */}
      {showJobsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white text-black rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
            {/* Header do Modal */}
            <div className="bg-orange-500 text-white p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Trabalhos Realizados</h2>
              <button 
                onClick={() => setShowJobsModal(false)}
                className="text-white hover:text-gray-200 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Seletor de Semana */}
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-500 text-sm font-semibold">
                  TRABALHOS {week === 'This Week' ? 'ESTA SEMANA' : 'SEMANA PASSADA'}
                </p>
                <button 
                  className="cursor-pointer text-orange-500 hover:text-orange-600 font-medium"
                  onClick={() => setWeek(week === 'This Week' ? 'Last Week' : 'This Week')}
                >
                  {week === 'This Week' ? '← ver semana passada' : 'ver esta semana →'}
                </button>
              </div>

              {/* Estatísticas dos Trabalhadores */}
              <div className="bg-slate-100 rounded-md p-4 mb-6 max-w-md">
                <div className="flex justify-between font-bold text-gray-600">
                  <p>Trabalhadores esta semana</p>
                  <p className="text-orange-500">x{uniqueWorkers.length}</p>
                </div>
                {uniqueWorkers.length > 0 && (
                  <ul className="border-t mt-3 pt-3">
                    {uniqueWorkers.map((worker: any) => (
                      <li key={worker.name} className="flex items-center p-2">
                        <img 
                          className="w-8 h-8 rounded-full border border-orange-500 mr-3" 
                          src={worker.profileImage ? worker.profileImage : '/noProfileImage.png'} 
                          alt={worker.name}
                        />
                        <span className="text-gray-700">{worker.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Lista de Trabalhos por Dia */}
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => {
                const dayJobs = filteredJobs.filter((job: any) => {
                  const jobDate = new Date(job.dateStart);
                  const dayName = jobDate.toLocaleDateString('en-US', { weekday: 'long' });
                  return dayName === day;
                });

                return (
                  <div key={day} className="mb-6">
                    <div className="flex justify-between border-b-2 border-gray-200 mb-3">
                      <h3 className="text-gray-600 text-xl font-medium capitalize">
                        {day === 'Monday' ? 'Segunda' : 
                         day === 'Tuesday' ? 'Terça' : 
                         day === 'Wednesday' ? 'Quarta' : 
                         day === 'Thursday' ? 'Quinta' : 
                         day === 'Friday' ? 'Sexta' : 
                         day === 'Saturday' ? 'Sábado' : 'Domingo'}
                      </h3>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {dayJobs.map((job: any) => (
                        <div key={job._id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-800 text-lg">{job.title}</h4>
                            <span className="text-orange-500 font-bold">£{job.normalRate}</span>
                          </div>
                          
                          <div className="space-y-2 text-sm text-gray-600">
                            <p><strong>Endereço:</strong> {job.address}</p>
                            <p><strong>CEP:</strong> {job.postcode}</p>
                            <p><strong>Data Início:</strong> {formatDate(job.dateStart)}</p>
                            {job.dateFinished && (
                              <p><strong>Data Fim:</strong> {formatDate(job.dateFinished)}</p>
                            )}
                            <p><strong>Equipe:</strong> {job.guysAmount} pessoas</p>
                          </div>

                          {job.guys && job.guys.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <p className="text-xs text-gray-500 mb-2">Equipe:</p>
                              <div className="flex flex-wrap gap-2">
                                {job.guys.map((guy: any) => (
                                  <span key={guy.name} className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
                                    {guy.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {dayJobs.length === 0 && (
                      <p className="text-gray-400 text-center py-4">Nenhum trabalho realizado neste dia</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
    </div>)
}

export default Home



  
