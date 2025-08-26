import type { NextPage } from 'next'

import "react-datepicker/dist/react-datepicker.css";
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'
import { useState, useEffect } from 'react'
import WeekDoneJobs from '../../../../components/WeekDoneAllJobs'
import ReactDatePicker from 'react-datepicker'

const Old: NextPage = ({jobs, allStats, debug, error}:any) => {
  const [week, setWeek] = useState('This Week')
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());

  // Debug: ver os dados que estão chegando
  console.log('Component Debug - allStats:', allStats);
  console.log('Component Debug - debug info:', debug);
  console.log('Component Debug - jobs count:', jobs?.length);
  console.log('Component Debug - error:', error);

  // Filtrar trabalhos com base nas datas selecionadas
  const filteredJobs = jobs.filter((job: any) => {
    const jobStartDate = new Date(job.dateStart);
    return jobStartDate >= fromDate && jobStartDate <= toDate;
  });

  // Obter trabalhadores únicos dos trabalhos filtrados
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
    <Layout>
      
        <>
          {/* Indicador de erro ou dados vazios */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              <strong>Erro:</strong> {error}
              {debug?.errorStack && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm">Ver detalhes técnicos</summary>
                  <pre className="text-xs mt-2 bg-red-50 p-2 rounded overflow-auto">
                    {debug.errorStack}
                  </pre>
                </details>
              )}
            </div>
          )}

          {!error && jobs.length === 0 && (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
              <strong>Atenção:</strong> Nenhum trabalho encontrado no sistema.
              {debug && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm">Ver informações de debug</summary>
                  <div className="text-sm mt-2 bg-yellow-50 p-2 rounded">
                    <p><strong>Jobs no sistema:</strong> {debug.anyJobs?.length || 0}</p>
                    <p><strong>Trabalhadores encontrados:</strong> {debug.allWorkers?.length || 0}</p>
                    <p><strong>Clientes encontrados:</strong> {debug.allClients?.length || 0}</p>
                  </div>
                </details>
              )}
            </div>
          )}

          <header className='flex justify-between items-center mb-6'>
            <div className='flex items-center gap-4'>
              <p className='text-gray-500 text-sm'>JOBS DONE {week === 'This Week'?week.toUpperCase():week.toUpperCase()}</p>
              <a className='cursor-pointer text-orange-500 hover:text-orange-600' onClick={() => setWeek(`${week === 'This Week'?'Last Week':'This Week'}`)}>
                 {week === 'This Week'?'see jobs last week →':'← back'}
              </a>
            </div>
          </header>

          {/* Cards de Estatísticas Gerais da Empresa */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Estatísticas Gerais da Empresa</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 text-center shadow-sm">
                <div className="text-4xl font-bold mb-2 text-gray-800">{allStats.totalJobs}</div>
                <p className="text-gray-700 font-medium">Total de Trabalhos</p>
                <p className="text-gray-500 text-sm mt-1">Todos os tempos</p>
              </div>
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 text-center shadow-sm">
                <div className="text-4xl font-bold mb-2 text-gray-800">{allStats.totalWorkers}</div>
                <p className="text-gray-700 font-medium">Trabalhadores</p>
                <p className="text-gray-700 text-sm mt-1">Equipe total</p>
              </div>
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 text-center shadow-sm">
                <div className="text-4xl font-bold mb-2 text-gray-800">{allStats.totalClients}</div>
                <p className="text-gray-700 font-medium">Clientes</p>
                <p className="text-gray-700 text-sm mt-1">Base de clientes</p>
              </div>
            </div>
          </div>
          
          <div>
                    <p className="text-xl py-2">Select Date</p>
                    <div className="sm:flex gap-2 ">
                        <p>From</p>
                        <ReactDatePicker 
                        className="border-2 text-center rounded"
                        selected={fromDate} 
                        onChange={(date:Date) => setFromDate(date)} 
                        dateFormat="d/M/Y"/>

                        <p>To</p>
                        <ReactDatePicker 
                        className="border-2 text-center rounded"
                        selected={toDate} 
                        onChange={(date:Date) => setToDate(date)}
                        dateFormat="d/M/Y"/>
                    </div>
                </div>
          <div>
            <WeekDoneJobs jobs={jobs} dayWeek={'Monday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Tuesday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Wednesday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Thursday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Friday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Saturday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Sunday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
          </div>
        </>
    </Layout>)
}

export default Old

export async function getServerSideProps() {
  try {
    console.log('🔍 Iniciando consultas Sanity...');
    
    // Consulta simples para todos os trabalhos realizados
    console.log('📋 Buscando trabalhos...');
    const jobs = await client.fetch(groq`
      *[_type == "job" && status == "done"] | order(dateStart desc){
        _id,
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
    `)
    console.log('✅ Trabalhos encontrados:', jobs.length);
    console.log('📄 Primeiro trabalho:', jobs[0]);

    // Consulta para todos os trabalhadores de todos os tempos
    console.log('👷 Buscando trabalhadores...');
    const allWorkers = await client.fetch(groq`
      *[_type == "guy"]{
        _id,
        name,
        phone,
        profileImage
      }
    `)
    console.log('✅ Trabalhadores encontrados:', allWorkers.length);
    console.log('👤 Primeiro trabalhador:', allWorkers[0]);

    // Consulta para ver se há algum job no sistema
    console.log('🔍 Verificando se há jobs no sistema...');
    const anyJobs = await client.fetch(groq`
      *[_type == "job"] | order(_createdAt desc)[0...5]{
        _id,
        _type,
        title,
        status
      }
    `)
    console.log('✅ Jobs no sistema:', anyJobs.length);
    console.log('📄 Jobs encontrados:', anyJobs);

    // Consulta para todos os clientes
    console.log('🏢 Buscando clientes...');
    const allClients = await client.fetch(groq`
      *[_type == "client"]{
        _id,
        name,
        image
      }
    `)
    console.log('✅ Clientes encontrados:', allClients.length);

    // Calcular todas as estatísticas no lado do cliente
    const totalJobs = jobs.length;
    
    // Total de trabalhadores de todos os tempos (não apenas dos trabalhos realizados)
    let totalWorkers = 0;
    if (allWorkers.length > 0) {
      totalWorkers = allWorkers.length;
    } else {
      // Se não encontrar guys direto, extrair dos trabalhos
      const workersFromJobs = new Set<string>();
      jobs.forEach((job: any) => {
        if (job.guys && Array.isArray(job.guys)) {
          job.guys.forEach((guy: any) => {
            if (guy.name) {
              workersFromJobs.add(guy.name);
            }
          });
        }
      });
      totalWorkers = workersFromJobs.size;
      console.log('🔧 Workers extraídos dos trabalhos:', totalWorkers);
    }

    // Total de clientes únicos do sistema
    const totalClients = allClients.length;

    console.log('📊 Estatísticas finais:', {
      totalJobs,
      totalWorkers,
      totalClients
    });

    // Estrutura final das estatísticas
    const allStats = {
      totalJobs,
      totalWorkers,
      totalClients
    };

    return {
      props: {
        jobs,
        allStats,
        debug: {
          allWorkers,
          anyJobs,
          allClients
        }
      }
    }
  } catch (error: any) {
    console.error('❌ Erro na consulta Sanity:', error);
    console.error('❌ Stack trace:', error.stack);
    return {
      props: {
        jobs: [],
        allStats: {
          totalJobs: 0,
          totalWorkers: 0,
          totalClients: 0
        },
        error: error.message,
        errorStack: error.stack
      }
    }
  }
}
