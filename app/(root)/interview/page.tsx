import Agent from "@/components/Agent";
import { dummyUser } from "@/constants/dummy-data";

const page = async () => {
  const user = dummyUser;
  return (
    <>
      <h3>Interview Generation</h3>
      <Agent userName={user?.name} userId={user?.id} type="generate" />
    </>
  );
};

export default page;
