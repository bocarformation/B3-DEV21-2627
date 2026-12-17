import {
    Alert, AlertIcon, Box, Button, FormControl, FormErrorMessage, FormLabel, Heading, Input, Stack,
} from "@chakra-ui/react";
import { useLoginForm } from "../hooks/use-login-form.hook";
import { Navigate } from "react-router-dom";

export const LoginForm = () => {
    const hook = useLoginForm();

    if (hook.isAuthenticated) {
        return <Navigate to="/projects" replace />;
    }

    return (
        <Box maxW="sm" mx="auto" mt={8} p={6} borderWidth={1} borderRadius="lg" boxShadow="lg">
            <Heading mb={6} textAlign="center">Connexion</Heading>

            {hook.networkError && (
                <Alert status="error" mb={4}>
                    <AlertIcon />
                    {hook.networkError}
                </Alert>
            )}
            {hook.isSessionExpired && (
                <Alert status="error" mb={4}>
                    <AlertIcon />
                  Ta session a expiré, reconnecte-toi !
                </Alert>
            )}

            <form
                noValidate
                onSubmit={(e) => {
                    e.preventDefault();
                    hook.submit();
                }}
            >
                <Stack spacing={4}>
                    <FormControl isInvalid={!!hook.errors.email}>
                        <FormLabel>Email</FormLabel>
                        <Input
                            type="email"
                            autoComplete="email"
                            value={hook.form.email}
                            onChange={(e) => hook.updateField("email", e.target.value)}
                        />
                        <FormErrorMessage>{hook.errors.email}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!hook.errors.password}>
                        <FormLabel>Mot de passe</FormLabel>
                        <Input
                            type="password"
                            autoComplete="current-password"
                            value={hook.form.password}
                            onChange={(e) => hook.updateField("password", e.target.value)}
                        />
                        <FormErrorMessage>{hook.errors.password}</FormErrorMessage>
                    </FormControl>

                    <Button
                        type="submit"
                        colorScheme="teal"
                        width="full"
                        isLoading={hook.isLoading}
                        isDisabled={!hook.isSubmittable}
                    >
                        Se connecter
                    </Button>
                </Stack>
            </form>
        </Box>
    );
};
