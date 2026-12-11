import { Grid, GridItem, VStack, Spacer, Divider, Box, Image, Flex } from '@chakra-ui/react'
import React from 'react'

// skills and open to learn skills
import skills from '../skills'
import openToLearnSkills from '../openToLearnSkills'

import Heady from './Heady'
import GridHandler from '../custom/GridHandler'

function Techs() {
  return (
    <Box w={"full"} h={"fit-content"}>
        <VStack
            p={4.5}
            w="full"
            id="techs"
            spacing={6}>
            <Spacer />
            <Heady
                my={4}
                fontweight={"normal"}
                data-aos="fade-up">Industry Skills</Heady>
            <Flex
                direction={{ base: "column", md: "row" }}
                align="center"
                justify="center"
                w="full"
                gap={6}>
                    <Image
                        src={require('../images/devops.png')}
                        title="Lean Agile"
                        w="full"
                        maxW="290px"
                        h="auto"
                        objectFit="contain"/>
                    <Image
                        src={require('../images/it_ako.png')}
                        title="IT Support"
                        w="full"
                        maxW="290px"
                        h="auto"
                        objectFit="contain"/>
            </Flex>
        </VStack>
        {/* <VStack
            p={4.5}
            w="full"
            id="techs"
            spacing={6}
        >
            <Spacer/>
            <Heady my={4} fontweight={"normal"} data-aos="fade-up">Technical Skills</Heady>
            <GridHandler skills ={skills}></GridHandler>
        </VStack>
        <VStack
            p={4.5}
            w="full"
            id="techs"
        >
            <Spacer/>
            <Heady fontweight={"normal"} data-aos="fade-up" fontSize={"1.7rem"}>Learning</Heady>
            <GridHandler skills ={openToLearnSkills} imageHeight={"50px"} imageWeight={"100%"} gridHright={"fit-content"}></GridHandler>
        </VStack> */}
    </Box>
  )
}

export default React.memo(Techs)