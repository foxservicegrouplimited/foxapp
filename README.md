*[_type == "job" && status == "done"] | order(publishedAt desc){
  _id,
  title,
  address,
  postcode,
  dateStart,
  dateFinished,
  details,
  guysAmount,
  guyType,
  status,
  "contactName": contact->name,
  "contactNumber": contact->phone,
  "guysName": guys[]->name,
  "guysPhone": guys[]->phone,
  "guysImage": guys[]->profileImage,
  "clientImage": client->image
}