import {
    Alert, AlertIcon, Box, Button, FormControl, FormErrorMessage, FormLabel, Heading, Input, Select, Stack,
} from "@chakra-ui/react";
import type { AuthModel } from "../domain/model/auth-model";
import { useRegisterForm } from "../hooks/use-register-form.hook";

export const RegisterForm = () => {
    const hook = useRegisterForm();

    return (
        <Box maxW="xl" mx="auto" mt={8} p={6} borderWidth={1} borderRadius="lg" boxShadow="lg">
            <Heading mb={6} textAlign="center">Inscription</Heading>

            {hook.networkError && (
                <Alert status="error" mb={4}>
                    <AlertIcon />
                    {hook.networkError}
                </Alert>
            )}

            {hook.isRegistered && (
                <Alert status="success" mb={4}>
                    <AlertIcon />
                    Compte créé ! Tu peux te connecter.
                </Alert>
            )}

            <form
                noValidate
                onSubmit={(e) => {
                    e.preventDefault(); // sinon le navigateur recharge la page
                    hook.submit();
                }}
            >
                <Stack spacing={4}>
                    <FormControl isInvalid={!!hook.errors.firstname}>
                        <FormLabel>Prénom</FormLabel>
                        <Input
                            autoComplete="given-name"
                            value={hook.form.firstname}
                            onChange={(e) => hook.updateField("firstname", e.target.value)}
                        />
                        <FormErrorMessage>{hook.errors.firstname}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!hook.errors.lastname}>
                        <FormLabel>Nom</FormLabel>
                        <Input
                            autoComplete="family-name"
                            value={hook.form.lastname}
                            onChange={(e) => hook.updateField("lastname", e.target.value)}
                        />
                        <FormErrorMessage>{hook.errors.lastname}</FormErrorMessage>
                    </FormControl>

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
                            autoComplete="new-password"
                            value={hook.form.password}
                            onChange={(e) => hook.updateField("password", e.target.value)}
                        />
                        <FormErrorMessage>{hook.errors.password}</FormErrorMessage>
                    </FormControl>

                    <FormControl>
                        <FormLabel>Rôle</FormLabel>
                        <Select
                            value={hook.form.role}
                            onChange={(e) => hook.updateField("role", e.target.value as AuthModel.Role)}
                        >
                            <option value="participant">Participant</option>
                            <option value="user">User</option>
                            <option value="admin">Administrateur</option>
                        </Select>
                    </FormControl>

                    <Button
                        type="submit"
                        colorScheme="teal"
                        width="full"
                        isLoading={hook.isLoading}
                        isDisabled={!hook.isSubmittable}
                    >
                        S'inscrire
                    </Button>
                </Stack>
            </form>
        </Box>
    );
};
