import com.nimbusds.jose.util.Pair;
import io.grpc.ManagedChannel;
import io.grpc.StatusRuntimeException;
import static org.project_kessel.api.inventory.v1beta2.KesselInventoryServiceGrpc.KesselInventoryServiceBlockingStub;
import org.project_kessel.api.inventory.v1beta2.*;

public class Example {
    public static void main(String[] args) {
        //#region setup
        String kesselEndpoint = "localhost:9081";

        Pair<KesselInventoryServiceBlockingStub, ManagedChannel> clientAndChannel =
            new ClientBuilder(kesselEndpoint)
                .insecure() // Local development only.
                .build();
        KesselInventoryServiceBlockingStub client = clientAndChannel.getLeft();
        //#endregion

        try {
            //#region check
            CheckForUpdateRequest checkRequest = CheckForUpdateRequest
                .newBuilder()
                .setObject(
                    ResourceReference
                        .newBuilder()
                        .setReporter(ReporterReference.newBuilder().setType("drive").build())
                        .setResourceId("doc-123")
                        .setResourceType("document")
                        .build()
                )
                .setRelation("view")
                .setSubject(
                    SubjectReference
                        .newBuilder()
                        .setResource(
                            ResourceReference
                                .newBuilder()
                                .setReporter(ReporterReference.newBuilder().setType("rbac").build())
                                .setResourceId("sarah")
                                .setResourceType("principal")
                                .build()
                        )
                        .build()
                )
                .build();

            CheckForUpdateResponse response = client.checkForUpdate(checkRequest);
            System.out.println(response.getAllowed());
        } catch (StatusRuntimeException e) {
            System.err.println(e.getStatus());
            throw e;
        } finally {
            clientAndChannel.getRight().shutdown();
        }
        //#endregion
    }
}
