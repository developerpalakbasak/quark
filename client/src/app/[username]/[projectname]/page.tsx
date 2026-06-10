import React from 'react'

interface ParamsProps {
  params: {
    username: string;
    projectname: string;
  };
}


const Overview = async ({ params }: ParamsProps) => {

  const { username, projectname } = await params;

  return (
    <div>
      {username}
      {projectname}
    </div>
  )
}

export default Overview