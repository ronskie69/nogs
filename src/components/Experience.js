import { Tabs, Tab, TabList, TabPanels, Flex, TabPanel, Text, UnorderedList, ListItem, Box, useMediaQuery } from '@chakra-ui/react';
import React, { useState } from 'react'
import Heady from './Heady';
//styles
// import '../css/timeline.css'
import aboutme from '../aboutme'

function Experience(){
    const { life_experience } = aboutme
    const years = life_experience.map(w => w.year)
    const year_titles = Array.from(new Set(years.sort((a,b) => b-a)))
    const [ selected, setSelected] = useState("All")

    const luma = "—";
    // console.log(year_titles)

    const [ smallScreen ] = useMediaQuery('(max-width: 720px)')


    return (
        <Flex
            w={(smallScreen) ? '100%' : "720px"}
            id="projects"
            justifyContent="center"
            h="full"
            alignItems="center"
            direction="column"
            p={6}>
            <Heady fontweight={"normal"} m={4}>Timeline</Heady>
            <Tabs mt={4} colorScheme="brand" variant={"line"} align="center">
                <TabList>
                    <Tab onClick={() => setSelected("All")}
                        _focus={{
                            boxShadow: 'none'
                        }}
                        textColor={selected === "All" && "#a0522d"}>
                            <Text size="sm" fontWeight="normal" fontSize={14}>All</Text>
                    </Tab>
                    {
                        year_titles.map(year => {
                            return (
                                <Tab onClick={() => setSelected(year)}
                                    _focus={{
                                        boxShadow: 'none'
                                    }}
                                    textColor={selected === year && "#a0522d"}>
                                        <Text size="sm" fontWeight="normal" fontSize={14}>{year}</Text>
                                </Tab>
                            )
                        })
                    }
                </TabList>
                <TabPanels>
                    <TabPanel>
                        {
                            life_experience
                            .sort((a,b) => b.id - a.id)
                            .map(w2 => {
                                return (
                                    <Box mt={6}>
                                        <Text size="sm" data-aos="fade-up" fontWeight={"bold"} fontSize={14} textAlign={"left"} ms="2" textColor={"#a0522d"}>
                                            ●&nbsp;&nbsp;&nbsp;
                                            {w2.position}
                                        </Text>
                                        <Text fontSize={13} data-aos="fade-up" textAlign={"left"} ms="2">{w2.company}</Text>
                                        <Text fontSize={12} data-aos="fade-up" textAlign={"left"} ms="2" mb="2">{w2.date}</Text>
                                        <UnorderedList styleType="'-'">
                                        {
                                            w2.desc.map(descr => {
                                                console.log(descr)
                                                return (
                                                    <ListItem data-aos="fade-up">
                                                        <Text size="sm" fontWeight="normal" fontSize={13} textAlign={"left"} ms="2">{descr}</Text>
                                                    </ListItem>
                                                )
                                            })
                                        }
                                        </UnorderedList>
                                    </Box>
                                )
                            })
                        }
                    </TabPanel>
                    {
                        year_titles.map(year => {
                            return (
                                <TabPanel>
                                    {
                                        life_experience
                                        .filter(w => w.year == year)
                                        .sort((a,b) => b.id - a.id)
                                        .map(w2 => {
                                            return (
                                                <Box mt={6}>
                                                    <Text size="sm" data-aos="fade-up" fontWeight={"bold"} fontSize={14} textAlign={"left"} ms="2" textColor={"#a0522d"}>
                                                        ●&nbsp;&nbsp;&nbsp;
                                                        {w2.position}
                                                    </Text>
                                                    <Text fontSize={13} data-aos="fade-up" textAlign={"left"} ms="2">{w2.company}</Text>
                                                    <Text fontSize={12} data-aos="fade-up" textAlign={"left"} ms="2" mb="2">{w2.date}</Text>
                                                    <UnorderedList styleType="'-'">
                                                    {
                                                        w2.desc.map(descr => {
                                                            console.log(descr)
                                                            return (
                                                                <ListItem data-aos="fade-up">
                                                                    <Text size="sm" fontWeight="normal" fontSize={13} textAlign={"left"} ms="2">{descr}</Text>
                                                                </ListItem>
                                                            )
                                                        })
                                                    }
                                                    </UnorderedList>
                                                </Box>
                                            )
                                        })
                                    }
                                </TabPanel>
                            )
                        })
                    }
                </TabPanels>
            </Tabs>
        </Flex>
    )
}

export default Experience;