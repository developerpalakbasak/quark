interface ParamsProps {
  params: {
    username: string;
    projectname: string;
  };
}

const DeploymentsPage = async ({ params }: ParamsProps) => {

  const { username, projectname } = await params;

  return (
    <div>DeploymentsPage
        <br />
          {username}
      {projectname}
    </div>
  )
}

export default DeploymentsPage