import React from 'react'

interface ParamsProps {
  params: {
    username: string;
    projectname: string;
  };
}

const SettingsPage = async ({ params }: ParamsProps) => {

  const { username, projectname } = await params;

  return (
    <div>SettingsPage
        <br />
          {username}
      {projectname}
    </div>
  )
}

export default SettingsPage