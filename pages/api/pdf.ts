import { NextApiRequest, NextApiResponse } from 'next';
import pdf from 'html-pdf';


function generatePDF(html: string, res: NextApiResponse) {
  const pdfStream = pdf.create(html).toStream((err, stream) => {
    if (err) {
      console.error('Erro ao gerar o PDF:', err);
      res.status(500).send('Erro ao gerar o PDF');
    } else {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=table.pdf');
      stream.pipe(res);
    }
  });
}

