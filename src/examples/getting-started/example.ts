import { ClientBuilder } from "@project-kessel/kessel-sdk/kessel/inventory/v1beta2";
import { Allowed } from "@project-kessel/kessel-sdk/kessel/inventory/v1beta2/allowed";

async function run() {
    //#region setup
    const client = new ClientBuilder("localhost:9081")
        .insecure() // Local development only.
        .buildAsync();
    //#endregion

    //#region check
    try {
        const response = await client.checkForUpdate({
            object: {
                reporter: { type: "drive" },
                resourceId: "doc-123",
                resourceType: "document",
            },
            relation: "view",
            subject: {
                resource: {
                    reporter: { type: "rbac" },
                    resourceId: "sarah",
                    resourceType: "principal",
                },
            },
        });
        console.log(Allowed[response.allowed]);
    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        client.close();
    }
    //#endregion
}

run();
