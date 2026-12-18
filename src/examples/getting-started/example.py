import grpc
from kessel.inventory.v1beta2 import (
    ClientBuilder,
    subject_reference_pb2,
    resource_reference_pb2,
    reporter_reference_pb2,
    allowed_pb2,
    check_for_update_request_pb2,
)

KESSEL_ENDPOINT = "localhost:9081"


def main():
    # region setup
    # For insecure local development:
    stub, channel = ClientBuilder(KESSEL_ENDPOINT).insecure().build()
    # endregion

    with channel:
        # region check
        subject = subject_reference_pb2.SubjectReference(
            resource=resource_reference_pb2.ResourceReference(
                reporter=reporter_reference_pb2.ReporterReference(type="rbac"),
                resource_id="sarah",
                resource_type="principal",
            )
        )

        resource_ref = resource_reference_pb2.ResourceReference(
            resource_id="doc-123",
            resource_type="document",
            reporter=reporter_reference_pb2.ReporterReference(type="drive"),
        )

        check_request = check_for_update_request_pb2.CheckForUpdateRequest(
            subject=subject,
            relation="view",
            object=resource_ref,
        )

        try:
            check_response = stub.CheckForUpdate(check_request)
            print(allowed_pb2.Allowed.Name(check_response.allowed))
        except grpc.RpcError as e:
            raise SystemExit(f"{e.code()}: {e.details()}") from e
        # endregion


if __name__ == "__main__":
    main()
