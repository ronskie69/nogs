import { 
    Flex,
    Grid,
    GridItem,
    Image,
    Tab,
    TabList,
    TabPanel,
    TabPanels,
    Tabs,
    Text,
    useMediaQuery,
    useColorModeValue
} from '@chakra-ui/react'
import Lightbox from 'react-image-lightbox'
import React, { useEffect, useState } from 'react'
import Heady from './Heady'
import { web, graphics, company, excel, pictures
 } from '../projects'
import ProjectCard from './ProjectCard'

import '../css/projects.css'
import Aos from 'aos'
import Gallery from '../gallery'

function Projects() {

    const [ selected, setSelected] = useState("Company")
    const [ imgIndex, setImgIndex ] = useState(0)
    const [ imgIndex2, setImgIndex2 ] = useState(0)
    const [ isOpen, setIsOpen ] = useState(false)
    const [ isOpen2, setIsOpen2 ] = useState(false)
    const [ smallScreen ] = useMediaQuery('(max-width: 768px)')
    const theme = useColorModeValue("light", "dark")

    useEffect(() => {
        Aos.refresh()
    },[selected])
  return (
    <Flex
        w="100%"
        maxWidth='1366px'
        id="projects"
        justifyContent="center"
        h="fit-content"
        alignItems="center"
        direction="column"
        p={2}
    >
        <Heady fontweight={"normal"} m={4}>My Outputs</Heady>
        <Tabs mt={4} colorScheme="brand" variant={"line"} align="center" w="fit-content">
            <TabList>
                <Tab onClick={() => setSelected("Company")}
                _focus={{
                    boxShadow: 'none'
                }}
                textColor={selected === "Company" && "#a0522d"}>
                    <Text size="sm" fontWeight="normal" fontSize={14}>Main</Text>
                </Tab>
                <Tab onClick={() => setSelected("Graphic")}
                _focus={{
                    boxShadow: 'none'
                }}
                textColor={selected === "Graphic" && "#a0522d"}>
                    <Text size="sm" fontWeight="normal" fontSize={14}>Design</Text>
                </Tab>
                <Tab onClick={() => setSelected("Data")}
                _focus={{
                    boxShadow: 'none'
                }}
                textColor={selected === "Data" && "#a0522d"}>
                    <Text size="sm" fontWeight="normal" fontSize={14}>Data</Text>
                </Tab>
                <Tab onClick={() => setSelected("Web")} 
                mr={2}
                _focus={{
                    boxShadow: 'none'
                }}
                textColor={selected === "Web" && "#a0522d"}>
                    <Text size="sm" fontWeight="normal" fontSize={14}>Web</Text>
                </Tab>
                <Tab onClick={() => setSelected("Pictures")} 
                mr={2}
                _focus={{
                    boxShadow: 'none'
                }}
                textColor={selected === "Pictures" && "#a0522d"}>
                    <Text size="sm" fontWeight="normal" fontSize={14}>Pics</Text>
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel>
                    <Grid 
                        mt={6}
                        className="grid-projects"
                        spacing={6}>
                        {
                            company.map((project, index) => {
                                return (
                                    <ProjectCard
                                        index={index}
                                        key={project.id}
                                        allProjects={company}
                                        project={project}/>
                                )
                            })
                        }
                    </Grid>
                </TabPanel>
                <TabPanel>
                    <Grid 
                        templateColumns={smallScreen ? "repeat(3, 75px)": "repeat(5, 200px)"}
                        placeContent="center"
                        w="fit-content"
                        gap="5px"
                        h="fit-content">
                        {
                            graphics.map((project, index) => {
                                return (
                                    <GridItem key={index}>
                                        <Image
                                            src={project.image}
                                            border='1px'
                                            borderColor={'#f4f5f6'}
                                            w="full"
                                            boxShadow="lg"
                                            boxSize={smallScreen ? "75px": "200px"}
                                            onClick={() => {
                                                setImgIndex(index)
                                                setIsOpen(!isOpen)
                                            }}
                                        />
                                    </GridItem>
                                )
                            })
                        }
                    </Grid>
                    {
                        isOpen &&
                        <Lightbox
                            mainSrc={graphics[imgIndex].image}
                            nextSrc={graphics[(imgIndex + 1) % graphics.length].image}
                            onCloseRequest={() => setIsOpen(!isOpen)}
                            onMoveNextRequest={() => setImgIndex((imgIndex+1)%graphics.length)}
                            onMovePrevRequest={() => setImgIndex((imgIndex + graphics.length -1)%graphics.length)}
                            imagePadding={30}
                            enableZoom={false}
                            prevSrc={graphics[(imgIndex + graphics.length - 1) % graphics.length]}
                        />     
                    }
                </TabPanel>
                <TabPanel>
                    <Grid 
                        mt={6}
                        className="grid-projects"
                        spacing={6}>
                        {
                            excel.map((data, index) => {
                                return (
                                    <ProjectCard
                                        index={index}
                                        key={data.id}
                                        allProjects={excel}
                                        project={data}/>
                                )
                            })
                        }
                    </Grid>
                </TabPanel>
                <TabPanel>
                    <Grid 
                        mt={6}
                        className="grid-projects"
                        spacing={6}>
                        {
                            web.map((project, index) => {
                                return (
                                    <ProjectCard
                                        index={index}
                                        key={project.id}
                                        allProjects={web}
                                        project={project}/>
                                )
                            })
                        }
                    </Grid>
                </TabPanel>
                <TabPanel>
                    <Grid 
                        mt={6}
                        // className="grid-projects"
                        // spacing={6}
                        templateColumns="repeat(4, 75px)" 
                        placeContent="center"
                        w="fit-content"
                        gap="5px"
                        h="fit-content"
                        >
                        {
                           pictures.map((img, index2) => {
                                return (
                                    <GridItem>
                                        <Image
                                            src={img.image}
                                            border='1px'
                                            boxSize="75px"
                                            onClick={() => {
                                                setImgIndex2(index2)
                                                setIsOpen2(!isOpen2)
                                            }}
                                            />
                                    </GridItem>
                                )
                            })
                        }
                    </Grid>
                    {
                        isOpen2 &&
                        <Lightbox
                            mainSrc={pictures[imgIndex2].image}
                            nextSrc={pictures[(imgIndex2 + 1) % pictures.length].image}
                            onCloseRequest={() => setIsOpen2(!isOpen2)}
                            onMoveNextRequest={() => setImgIndex2((imgIndex2+1)%pictures.length)}
                            onMovePrevRequest={() => setImgIndex2((imgIndex2 + pictures.length -1)%pictures.length)}
                            imagePadding={30}
                            enableZoom={false}
                            prevSrc={pictures[(imgIndex2 + pictures.length - 1) % pictures.length]}
                        />     
                    }
                </TabPanel>
            </TabPanels>
        </Tabs>
    </Flex>

  )
}

export default Projects