// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { projectId, dataset, token } from '../../lib/useSanity'

type Data = {
  name: string
}

export default async function updateJob( req: NextApiRequest, res: NextApiResponse<Data>) {

  const data = JSON.parse(req.body)
 
  const mutations = [{ createOrReplace: data }]
  
  fetch(`https://${projectId()}.api.sanity.io/v2021-06-07/data/mutate/${dataset()}`, {
    method: 'post',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token()}`
    },
    body: JSON.stringify({mutations})
  })
    .then(response => response.json())
    .then(result => console.log(result))
    .catch(error => console.error(error))
}
