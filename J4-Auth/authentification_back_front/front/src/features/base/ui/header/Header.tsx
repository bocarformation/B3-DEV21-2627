import { Box, Button, Link as ChakraLink, Flex, HStack, Text } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import { useAppDispatch, type AppState } from "../../../../store/store";
import { logoutUserAction } from "../../../auth/actions/logout-user.actions";

export const Header = () => {
    const dispatch = useAppDispatch();
    const user = useSelector((state: AppState) => state.auth.user);

    return (
        <Box as="header" bg="gray.800" px={8} py={4} boxShadow="md">
            <Flex justify="space-between" mx="auto" w={"100%"}>

                <HStack spacing={6}>
                    {!user ? (
                        <>
                            <ChakraLink as={RouterLink} to="/login" color="white" _hover={{ color: "teal.300" }}>
                                Login
                            </ChakraLink>
                            <ChakraLink as={RouterLink} to="/register" color="white" _hover={{ color: "teal.300" }}>
                                Register
                            </ChakraLink>
                        </>
                    ) : (
                        <>
                            <ChakraLink as={RouterLink} to="/projects" color="white" _hover={{ color: "teal.300" }}>
                                Projects
                            </ChakraLink>
                        </>
                    )}
                </HStack>

                {user && (
                    <HStack>
                        <Text color={"white"}>{user.email}</Text>
                        <Button size="sm" onClick={() => dispatch(logoutUserAction())}>Se déconnecter</Button>
                    </HStack>
                )}
            </Flex>
        </Box>
    );
};
