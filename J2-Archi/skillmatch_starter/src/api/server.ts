import { User } from "../domain/entities/user";
import app from "./app";
import container from "./config/dependency-injection";

const PORT = process.env.PORT || 8000;

const startServer = async () => {

    await container.resolve("userRepository").save(
        new User({id: "Bocar", email: "bocar@gmail.com", password: "azerty"})
    )
    app.listen(PORT, () => {
        console.log(`✅ Server is running on port ${PORT}`)
    })
}

startServer().then(() => console.log('✅ Server started'))