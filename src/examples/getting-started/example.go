package main

import (
	"context"
	"fmt"
	"log"

	"github.com/project-kessel/kessel-sdk-go/kessel/inventory/v1beta2"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func main() {
	ctx := context.Background()

	//#region setup
	inventoryClient, conn, err := v1beta2.NewClientBuilder("localhost:9081").
		Insecure(). // Local development only.
		Build()
	if err != nil {
		log.Fatal("Failed to create gRPC client:", err)
	}
	defer func() {
		if closeErr := conn.Close(); closeErr != nil {
			log.Printf("Failed to close gRPC client: %v", closeErr)
		}
	}()
	//#endregion

	//#region check
	checkRequest := &v1beta2.CheckForUpdateRequest{
		Object: &v1beta2.ResourceReference{
			ResourceType: "document",
			ResourceId:   "doc-123",
			Reporter:     &v1beta2.ReporterReference{Type: "drive"},
		},
		Relation: "view",
		Subject: &v1beta2.SubjectReference{
			Resource: &v1beta2.ResourceReference{
				ResourceType: "principal",
				ResourceId:   "sarah",
				Reporter:     &v1beta2.ReporterReference{Type: "rbac"},
			},
		},
	}

	response, err := inventoryClient.CheckForUpdate(ctx, checkRequest)
	if err != nil {
		if st, ok := status.FromError(err); ok {
			switch st.Code() {
			case codes.Unavailable:
				log.Fatal("Service unavailable: ", err)
			case codes.PermissionDenied:
				log.Fatal("Permission denied: ", err)
			default:
				log.Fatal("gRPC connection error: ", err)
			}
		} else {
			log.Fatal("Unknown error: ", err)
		}
	}
	fmt.Println(response.GetAllowed())
	//#endregion
}
