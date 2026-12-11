import { Grid, GridItem, Image } from '@chakra-ui/react'
import React from 'react'
import skills from '../skills'

function GridHandler({ skills, gridHright, imageHeight, imageWeight }) {
  return (
    <Grid 
        templateColumns="repeat(3, minmax(100px, 1fr))" 
        gap="0"
        justifyItems="center"
        w="full"
        data-aos="fade-up"
        data-aos-duration="1300"
        mt={8}
        h={gridHright ?? "400px"}
        p={4}>
        {
            skills.map((skill, i) => {
                return (
                    <GridItem
                        h={"80px"}
                        gap={0}
                        key={i}
                        maxW={"80px"}>
                        <Image
                            h={imageHeight}
                            w={imageWeight}
                            src={skill}
                            title={skill.split("/")[0]}
                            filter="contast(110%)"
                        />
                    </GridItem>
                )
            })
        }
    </Grid>
  )
}

export default React.memo(GridHandler)