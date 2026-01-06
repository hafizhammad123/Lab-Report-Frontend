import { AccordionUsage, Navbar, PatientInfoBox } from "../../Components"
import Layout from "../../Components/Layout"

const Home = () => {
  return (
    <>
      <Layout>
        <Navbar userActive={true} />
        <PatientInfoBox />
        <AccordionUsage />
      </Layout>
    </>
  )
}

export default Home