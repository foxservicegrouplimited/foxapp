import groq from "groq";
import Layout from "../../../components/Office/Layout";
import client from "../../../lib/client";
import { Job } from "../../../types/job";
import moment from "moment";
import { useState } from "react";
import { Clipboard, ClipboardCheck } from "lucide-react";

interface Jobs {
  jobs: Job[];
}

export default function Invoice({ jobs }: Jobs) {
  const [copied, setCopied] = useState(false);

  function handleCopyClick() {
    const tableData = jobs.map((job) => {
      return `${formatDate(job.dateStart)}\t${formatTime(job.dateStart)}\t${formatTime(job.dateFinished)}\t${job.title}\t${calculateHours(job.dateStart, job.dateFinished)}\t${job.guysAmount}\t${calculatePrice(job.dateStart, job.dateFinished, Number(job.guysAmount))}`;
    });
    const tableText = tableData.join('\n');

    // Copiar para a área de transferência
    navigator.clipboard.writeText(tableText)
      .then(() => {
        setCopied(true);
      })
      .catch((error) => {
        console.error('Erro ao copiar para a área de transferência:', error);
      });
  }

  function handleDownloadPdf() {
    const tableHTML = `
      <html>
        <head>
          <style>
            /* Estilos adicionais podem ser adicionados aqui */
          </style>
        </head>
        <body>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>From</th>
                <th>To</th>
                <th>Job Details</th>
                <th>Hours</th>
                <th>Workers</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${jobs.map((job) => `
                <tr>
                  <td>${formatDate(job.dateStart)}</td>
                  <td>${formatTime(job.dateStart)}</td>
                  <td>${formatTime(job.dateFinished)}</td>
                  <td>${job.title}</td>
                  <td>${calculateHours(job.dateStart, job.dateFinished)}</td>
                  <td>${job.guysAmount}</td>
                  <td>${calculatePrice(job.dateStart, job.dateFinished, Number(job.guysAmount))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;

    fetch('/api/pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tableHTML }),
    })
      .then((response) => {
        if (response.ok) {
          // Faz o download do PDF
          response.blob().then((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'table.pdf';
            a.click();
            URL.revokeObjectURL(url);
          });
        } else {
          console.error('Erro ao gerar o PDF:', response.status);
        }
      })
      .catch((error) => {
        console.error('Erro ao gerar o PDF:', error);
      });
  }

  function formatTime(timeString: string): string {
    const time = moment(timeString);
    const formattedTime = time.format('HH:mm');
    return formattedTime;
  }

  function formatDate(dateString: string): string {
    const date = moment(dateString).format('DD/MM');
    return date;
  }

  function formatPrice(price: number) {
    const formattedPrice = `£${price.toFixed(2)}`;
    return formattedPrice;
  }

  function calculateHours(dateStart: string, dateFinished: string) {
    const start = moment(dateStart);
    const end = moment(dateFinished);
    const duration = moment.duration(end.diff(start));
    const hours = duration.asHours();
    return hours;
  }

  function calculatePrice(dateStart: string, dateFinished: string, guysAmount: number) {
    const start = moment(dateStart);
    const end = moment(dateFinished);
    let totalPrice = 0;
    let currentMoment = moment(start);

    while (currentMoment.isBefore(end)) {
      const hour = currentMoment.hour();
      const isWeekend = currentMoment.day() === 0 || currentMoment.day() === 6;

      if (isWeekend) {
        if (currentMoment.day() === 0) { // Domingo
          totalPrice += 25;
        } else if (currentMoment.day() === 6) { // Sábado
          if (currentMoment.isBetween(moment(currentMoment).set('hour', 7), moment(currentMoment).set('hour', 17), 'hour')) {
            totalPrice += 18.75;
          } else {
            totalPrice += 25;
          }
        }
      } else {
        if (hour >= 6 && hour < 8) {
          totalPrice += 18.75;
        } else if (hour >= 8 && hour < 17) {
          totalPrice += 12.5;
        } else if (hour >= 17 && hour < 20) {
          totalPrice += 18.75;
        } else {
          totalPrice += 25;
        }
      }

      currentMoment.add(1, 'hours');
    }

    const priceFormatted = formatPrice(totalPrice * guysAmount);
    return priceFormatted;
  }

  return (
    <Layout>
      <>
      <div>
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                From
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                To
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Job Details
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hours
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Workers
              </th>
              <th scope="col" className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {jobs.map((job) => (
              <tr key={job._id}>
                <td className="px-6 py-4 whitespace-nowrap">{formatDate(job.dateStart)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{formatTime(job.dateStart)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{formatTime(job.dateFinished)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{job.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {calculateHours(job.dateStart, job.dateFinished)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{job.guysAmount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {calculatePrice(job.dateStart, job.dateFinished, Number(job.guysAmount))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 my-2 rounded"
        onClick={handleCopyClick}
      >
        {copied ? <ClipboardCheck /> : <Clipboard />}
      </button>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 my-2 rounded"
        onClick={handleDownloadPdf}
      >
        Download PDF
      </button>
      </>
    </Layout>
  );
}

export async function getServerSideProps() {
  const today = moment();
  const lastWeekStart = moment(today).subtract(1, 'weeks').startOf('isoWeek').add(0, 'days');
  const lastWeekEnd = moment(lastWeekStart).add(7, 'days');

  const jobsQuery = groq`
    *[_type == "job" && status == "done" && dateTime(dateStart) >= dateTime($lastWeekStart) && dateTime(dateStart) <= dateTime($lastWeekEnd)] | order(dateStart asc) {
      _id,
      title,
      dateStart,
      dateFinished,
      guysAmount,
      "clientName": client->name,
      "rate": client->rate,
      "saturdayRateFrom": client->saturdayRateFrom,
      "sundayRateFrom": client->sundayRateFrom,
      "sundayTo": client->sundayRateTo
    }
  `;

  const jobsParams = {
    lastWeekStart: lastWeekStart.toISOString(),
    lastWeekEnd: lastWeekEnd.toISOString()
  };

  const jobs = await client.fetch(jobsQuery, jobsParams);

  return {
    props: {
      jobs,
    },
  };
}
